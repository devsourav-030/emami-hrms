// routes/moduleApprovals.js (or any appropriate filename)
import { NextResponse } from 'next/server'
import { revalidateTag } from 'next/cache'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const reqBody = await req.json()
  const { categoryID } = reqBody

  try {
    revalidateTag('notice-board')
    const db = await createConnection()

    const sql = `SELECT 
    kc.*,
    emp.prefix,
    emp.firstname,
    emp.lastname,
    emp.department,
    emp.job_title,
    p.title AS category
FROM hr_policy kc
LEFT JOIN hr_employees emp 
    ON kc.employee_id = emp.emp_sap_id
LEFT JOIN hr_policy p 
    ON kc.parrent_id = p.polid
WHERE kc.parrent_id ='${categoryID}' AND kc.type='P' ORDER BY kc.polid DESC`

    const [rows] = await db.query(sql)

    // Get all polids from the main rows
    const polids = rows.map(row => row.polid)
    let filesMap = {}

    if (polids.length) {
      // Query to fetch files for all polids
      const [fileRows] = await db.query(
        `SELECT polfid, polid, upload_file_name FROM hr_policy_files WHERE polid IN (?)`,
        [polids]
      )

      // Group files by polid
      fileRows.forEach(file => {
        if (!filesMap[file.polid]) {
          filesMap[file.polid] = []
        }

        filesMap[file.polid].push(file)
      })
    }

    // Attach files array to each row
    const itemData = rows.map(row => ({
      ...row,
      files: filesMap[row.polid] || []
    }))

    const [categoryData] = await db.query(`SELECT title FROM hr_policy WHERE polid=${categoryID}`)

    return NextResponse.json({ itemData: itemData, categoryData: categoryData })
  } catch (error) {
    console.error('Error while fetching data:', error)

    return NextResponse.json({
      message: error.code,
      success: false,
      status: error.errno,
      error: error.message
    })
  }
}

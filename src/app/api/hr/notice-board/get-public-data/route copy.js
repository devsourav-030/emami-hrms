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
FROM hr_notice_board kc
LEFT JOIN hr_employees emp 
    ON kc.employee_id = emp.emp_sap_id
LEFT JOIN hr_notice_board p 
    ON kc.parrent_id = p.nid
WHERE kc.parrent_id ='${categoryID}' AND kc.type='P' ORDER BY kc.nid DESC`

    const [rows] = await db.query(sql)

    // Get all nids from the main rows
    const nids = rows.map(row => row.nid)
    let filesMap = {}

    if (nids.length) {
      // Query to fetch files for all nids
      const [fileRows] = await db.query(
        `SELECT nbfid, nid, upload_file_name FROM hr_notice_board_files WHERE nid IN (?)`,
        [nids]
      )

      // Group files by nid
      fileRows.forEach(file => {
        if (!filesMap[file.nid]) {
          filesMap[file.nid] = []
        }

        filesMap[file.nid].push(file)
      })
    }

    // Attach files array to each row
    const itemData = rows.map(row => ({
      ...row,
      files: filesMap[row.nid] || []
    }))

    const [categoryData] = await db.query(`SELECT title FROM hr_notice_board WHERE nid=${categoryID}`)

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

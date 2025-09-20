// routes/moduleApprovals.js (or any appropriate filename)
import { NextResponse } from 'next/server'
import { revalidateTag } from 'next/cache'
import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const reqBody = await req.json()
  const { categoryID } = reqBody

  try {
    revalidateTag('knowledge-centre')
    const db = await createConnection()

    if (categoryID == 'all') {
      const sql = `SELECT 
    kc.*,
    emp.prefix,
    emp.firstname,
    emp.lastname,
    emp.department,
    emp.job_title,
    p.title AS category
FROM hr_knowledge_centre kc
LEFT JOIN hr_employees emp 
    ON kc.employee_id = emp.emp_sap_id
LEFT JOIN hr_knowledge_centre p 
    ON kc.parrent_id = p.knid
WHERE kc.is_active = '1' 
  AND kc.parrent_id != 0
ORDER BY kc.knid DESC`

      const [rows] = await db.query(sql)

      // Get all knids from the main rows
      const knids = rows.map(row => row.knid)
      let filesMap = {}

      if (knids.length) {
        // Query to fetch files for all knids
        const [fileRows] = await db.query(
          `SELECT knFID, knid, upload_file_name FROM hr_knowledge_centre_files WHERE knid IN (?)`,
          [knids]
        )

        // Group files by knid
        fileRows.forEach(file => {
          if (!filesMap[file.knid]) {
            filesMap[file.knid] = []
          }
          filesMap[file.knid].push(file)
        })
      }

      // Attach files array to each row
      const itemData = rows.map(row => ({
        ...row,
        files: filesMap[row.knid] || []
      }))

      return NextResponse.json({ itemData, categoryData: [{ title: 'All Knowledge Center Files' }] })
    } 
    else {
      const sql = `SELECT 
        kc.*,
        emp.prefix,
        emp.firstname,
        emp.lastname,
        emp.department,
        emp.job_title,
        p.title AS category
      FROM hr_knowledge_centre kc
      LEFT JOIN hr_employees emp 
          ON kc.employee_id = emp.emp_sap_id
      LEFT JOIN hr_knowledge_centre p 
          ON kc.parrent_id = p.knid
      WHERE kc.parrent_id = ? AND kc.is_active='1'
      ORDER BY kc.knid DESC`

      const [rows] = await db.query(sql, [categoryID])

      // Get all knids from the main rows
      const knids = rows.map(row => row.knid)
      let filesMap = {}

      if (knids.length) {
        // Query to fetch files for all knids
        const [fileRows] = await db.query(
          `SELECT knFID, knid, upload_file_name FROM hr_knowledge_centre_files WHERE knid IN (?)`,
          [knids]
        )

        // Group files by knid
        fileRows.forEach(file => {
          if (!filesMap[file.knid]) {
            filesMap[file.knid] = []
          }
          filesMap[file.knid].push(file)
        })
      }

      // Attach files array to each row
      const itemData = rows.map(row => ({
        ...row,
        files: filesMap[row.knid] || []
      }))

      const [categoryData] = await db.query(
        `SELECT title FROM hr_knowledge_centre WHERE knid = ?`,
        [categoryID]
      )

      return NextResponse.json({ itemData, categoryData })
    }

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

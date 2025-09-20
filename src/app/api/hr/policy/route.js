import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const modifiedby = 0

  try {
    const db = await createConnection()

    // Insert into hr_policy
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
WHERE kc.type ='P'
ORDER BY kc.polid DESC;
`

    const [rows] = await db.query(sql)

    return NextResponse.json(rows)
  } catch (error) {
    console.error('Error while fatching data:', error)

    return NextResponse.json({
      message: error.code,
      success: false,
      status: error.errno,
      error: error.message
    })
  }
}

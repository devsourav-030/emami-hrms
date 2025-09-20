import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const modifiedby = 0

  try {
    const db = await createConnection()

    // Insert into hr_notice_board
    const sql = `SELECT 
    kc.*,
    emp.prefix,
    emp.firstname,
    emp.lastname,
    emp.department,
    emp.job_title,
    p.title AS category,
    GROUP_CONCAT(bu.bunit_name ORDER BY bu.bunit_name SEPARATOR ', ') AS business_units
FROM hr_notice_board kc
LEFT JOIN hr_employees emp 
    ON kc.employee_id = emp.emp_sap_id
LEFT JOIN hr_notice_board p 
    ON kc.parrent_id = p.nid
LEFT JOIN hr_business_unit bu 
    ON FIND_IN_SET(bu.bid, kc.notice_for)
WHERE kc.type = 'P'
GROUP BY kc.nid
ORDER BY kc.nid DESC`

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

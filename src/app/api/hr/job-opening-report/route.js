import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const reqBody = await req.json()
  const { fromDate, toDate } = reqBody



  try {
    const db = await createConnection()

    const sql = `SELECT 
    hr_job_openings.*,
    dept.deptname AS department_name,
    sec.deptname AS section_name,
    hr_business_unit.bunit_name
FROM 
    hr_job_openings
LEFT JOIN 
    hr_departments AS dept ON hr_job_openings.department = dept.id
    LEFT JOIN 
    hr_business_unit  ON hr_job_openings.business_unit = hr_business_unit.bid
LEFT JOIN 
    hr_departments AS sec ON hr_job_openings.section = sec.id
WHERE 
    hr_job_openings.createddate >= '${fromDate} 00:00:00' 
    AND hr_job_openings.createddate <= '${toDate} 23:59:59'
ORDER BY 
    hr_job_openings.id DESC;`

    const [rows] = await db.query(sql)

    return NextResponse.json(rows)
  } catch (error) {
    console.log(error)

    return NextResponse.json({ error: error.message })
  }
}

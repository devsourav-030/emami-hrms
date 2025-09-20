import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()
    const { username } = reqBody
    const db = await createConnection()

    const sql = `SELECT 
  hr_job_openings.*,
  hr_employees.prefix,
  hr_employees.firstname,
  hr_employees.lastname,
  hr_approval_status.status_name,
  hr_approval_status.icon_class,
  hr_business_unit.bunit_name, 
  hr_departments.deptname AS department_name, 
  hr_sections.deptname AS section_name,
  (
    SELECT COUNT(*) 
    FROM hr_job_candidates 
    WHERE is_forrowrded = 1 
      AND job_req_id = hr_job_openings.id
  ) AS my_candidate_count
FROM hr_job_openings 
LEFT JOIN hr_employees ON hr_job_openings.employee_id = hr_employees.emp_sap_id 
LEFT JOIN hr_business_unit ON hr_job_openings.business_unit = hr_business_unit.bid
LEFT JOIN hr_departments AS hr_departments ON hr_job_openings.department = hr_departments.id 
LEFT JOIN hr_departments AS hr_sections ON hr_job_openings.section = hr_sections.id  
LEFT JOIN hr_approval_status ON hr_job_openings.status = hr_approval_status.sid
WHERE hr_job_openings.employee_id = ?
ORDER BY hr_job_openings.id DESC
`

    const [rows] = await db.query(sql, [username])

    return NextResponse.json(rows)
  } catch (error) {
    console.log(error)

    return NextResponse.json({ error: error.message })
  }
}

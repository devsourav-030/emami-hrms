import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()
    const { username } = reqBody
    const db = await createConnection()

    const sql = `SELECT hr_job_openings.*,
     hr_business_unit.bunit_name, 
     hr_departments.deptname AS department_name, 
     hr_sections.deptname AS section_name, 
     hr_employees.emp_sap_id
    
     FROM hr_job_openings 
     LEFT JOIN hr_business_unit ON hr_job_openings.business_unit = hr_business_unit.bid 
     LEFT JOIN hr_departments AS hr_departments ON hr_job_openings.department = hr_departments.id 
     LEFT JOIN hr_departments AS hr_sections ON hr_job_openings.section = hr_sections.id 
     LEFT JOIN hr_employees ON hr_job_openings.created_by = hr_employees.emp_sap_id WHERE hr_job_openings.plant_head_user=? AND hr_job_openings.hr_approved_user=? AND hr_job_openings
     `

    const [rows] = await db.query(sql, [username, 1])

    return NextResponse.json(rows)
  } catch (error) {
    console.log(error)

    return NextResponse.json({ error: error.message })
  }
}

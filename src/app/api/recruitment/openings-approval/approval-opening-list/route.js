import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()
    const { username } = reqBody

    const db = await createConnection()

    const sql = `SELECT hr_job_openings_forowarding.*,
    hr_job_openings.id, hr_job_openings.job_title, hr_job_openings.business_unit, hr_job_openings.category, hr_job_openings.department, hr_job_openings.section, hr_job_openings.job_position, hr_job_openings.hiringMode, hr_job_openings.job_justification, hr_job_openings.recommender, hr_job_openings.reqExp, hr_job_openings.reqAge, hr_job_openings.reqQualification, hr_job_openings.repace_of, hr_job_openings.resign_date, hr_job_openings.last_working_date, hr_job_openings.job_description, hr_job_openings.job_remarks, hr_job_openings.vacancyno, hr_job_openings.no_of_vacancy, hr_job_openings.filled_positions, hr_job_openings.status,
    hr_business_unit.bunit_name, 
     hr_departments.deptname AS department_name, 
     hr_sections.deptname AS section_name, 
     hr_employees.firstname,
     hr_employees.lastname   
     FROM hr_job_openings_forowarding 
     LEFT JOIN hr_job_openings ON hr_job_openings_forowarding.opening_id = hr_job_openings.id 
     LEFT JOIN hr_business_unit ON hr_job_openings.business_unit = hr_business_unit.bid 
     LEFT JOIN hr_departments AS hr_departments ON hr_job_openings.department = hr_departments.id 
     LEFT JOIN hr_departments AS hr_sections ON hr_job_openings.section = hr_sections.id 
     LEFT JOIN hr_employees ON hr_job_openings.created_by = hr_employees.emp_sap_id 
     WHERE hr_job_openings_forowarding.access_user=? AND hr_job_openings_forowarding.is_approved=0
     `

    const [rows] = await db.query(sql, [username])

    return NextResponse.json(rows)
  } catch (error) {
    console.log(error)

    return NextResponse.json({ error: error.message })
  }
}

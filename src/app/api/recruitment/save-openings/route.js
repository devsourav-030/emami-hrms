import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()

    const {
      inplaceof,
      resignationdate,
      lastWorkingDay,
      position,
      vacantForm,
      department,
      section,
      category,
      recruitmentType,
      justification,
      hiringMode,
      recommender,
      reqExp,
      reqAge,
      reqQualification,
      vacancyno,
      remarks,
      jobDescription,
      username,
      no_of_vacancy,
      reporting_user
    } = reqBody

    const createdBy = username
    const status_job = 0
    const filled_positions = 0
    let plant_head_approved_user

    if (vacantForm == '2') {
      plant_head_approved_user = 0
    } else {
      plant_head_approved_user = 1
    }

    const db = await createConnection()

    const sql = `INSERT INTO hr_job_openings (job_title, business_unit, category, department, section, job_position, hiringMode,job_justification, recommender, reqExp, reqAge, reqQualification, repace_of,resign_date, last_working_date, job_description, job_remarks, vacancyno, no_of_vacancy,filled_positions, status, created_by) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`

    const values = [
      position,
      vacantForm,
      category,
      department,
      section,
      recruitmentType,
      hiringMode,
      justification,
      recommender,
      reqExp,
      reqAge,
      reqQualification,
      inplaceof,
      resignationdate,
      lastWorkingDay,
      jobDescription,
      remarks,
      vacancyno,
      no_of_vacancy,
      filled_positions,
      status_job,
      createdBy
    ]

    const userRow = await db.query(sql, values)
    const [result] = await db.query('SELECT LAST_INSERT_ID() as id')
    const lastInsertId = result[0].id

    if (lastInsertId > 0) {
      const sql = `INSERT INTO hr_job_openings_forowarding(opening_id, created_by,access_user, is_approved) VALUES (?,?,?,?)`
      const values = [lastInsertId, createdBy, reporting_user, 0]

      await db.query(sql, values)
    }

    const response = NextResponse.json({
      message: 'Save successful',
      success: true,
      status: 200
    })

    return response
  } catch (error) {
    console.log('Error while login user.', error)

    return NextResponse.json({ error: error.message })
  }
}

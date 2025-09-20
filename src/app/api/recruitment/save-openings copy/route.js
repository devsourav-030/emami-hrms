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
      reporting_user,
      userCEO,
      userPlantHead,
      userHrHead,
      userBusinessUnitId
    } = reqBody

    const approve_reporting_user = 0
    const hr_approved_user = 0
    const ceo_approved_user = 0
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

    const sql = `INSERT INTO hr_job_openings (job_title, business_unit, category, department, section, job_position, hiringMode, job_justification, recommender, reqExp, reqAge, reqQualification, repace_of, resign_date, last_working_date, job_description, job_remarks, vacancyno, no_of_vacancy, filled_positions, status, created_by, reporting_user, approve_reporting_user, hr_urser, hr_approved_user, plant_head_user, plant_head_approved_user, ceo_user, ceo_approved_user) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`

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
      createdBy,
      reporting_user,
      approve_reporting_user,
      userHrHead,
      hr_approved_user,
      userPlantHead,
      plant_head_approved_user,
      userCEO,
      ceo_approved_user
    ]

    const userRow = await db.query(sql, values)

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

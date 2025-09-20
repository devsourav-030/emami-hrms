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
      no_of_vacancy,
      id
    } = reqBody

    let plant_head_approved_user

    if (vacantForm == '2') {
      plant_head_approved_user = 0
    } else {
      plant_head_approved_user = 1
    }

  
    const db = await createConnection()

    const sql = `UPDATE hr_job_openings 
        SET job_title = ?, business_unit = ?, category = ?, department = ?, section = ?, job_position = ?, hiringMode = ?, job_justification = ?, recommender = ?, reqExp = ?, reqAge = ?, reqQualification = ?, repace_of = ?, resign_date = ?, last_working_date = ?, job_description = ?, job_remarks = ?, vacancyno = ?,no_of_vacancy=?,plant_head_approved_user=?
        WHERE id = ?`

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
      plant_head_approved_user,
      id
    ]

    const userRow = await db.query(sql, values)

    const response = NextResponse.json({
      message: 'Update successful',
      success: true,
      status: 200
    })

    return response
  } catch (error) {
    console.log('Error while login user.', error)

    return NextResponse.json({ error: error.message })
  }
}

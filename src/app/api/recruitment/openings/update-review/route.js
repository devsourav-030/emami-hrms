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
      remarks,
      jobDescription,
      no_of_vacancy,
      id,
      userBusinessUnitId,
      module_id
    } = reqBody

    const db = await createConnection()

    const sql = `UPDATE hr_job_openings 
        SET job_title = ?, business_unit = ?, category = ?, department = ?, section = ?, job_position = ?, hiringMode = ?, job_justification = ?, recommender = ?, reqExp = ?, reqAge = ?, reqQualification = ?, repace_of = ?, resign_date = ?, last_working_date = ?, job_description = ?, job_remarks = ?, no_of_vacancy=?, status='1'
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
      no_of_vacancy,
      id
    ]

    await db.query(sql, values)
    const EPDSQL = `UPDATE hr_module_approver_list SET is_approved = '1' WHERE business_unit_id='${userBusinessUnitId}' AND module_item_id = '${id}' AND is_approved='5' AND mid='${module_id}'`
    const [userRow] = await db.query(EPDSQL)

    if (userRow.affectedRows > 0) {
      return NextResponse.json({
        message: 'Request successfuly saved',
        success: true,
        status: 200
      })
    } else {
      return NextResponse.json({
        message: 'Unable to save request',
        success: false,
        status: 400
      })
    }
  } catch (error) {
    console.log('Error while login user.', error)

    return NextResponse.json({ error: error.message })
  }
}

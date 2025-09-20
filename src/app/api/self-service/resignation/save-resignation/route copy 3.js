import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()

    const {
      employeeCode,
      lastWorkingDay,
      resignCause,
      requestReleaseDate,
      userBranchHr,
      userPlantHead,
      reportUser,
      userHrHead,
      userCEO
    } = reqBody

    const db = await createConnection()
    const sql = `INSERT INTO hr_resignation_register(employee_id, last_working_day, resignCause, request_release_date, brach_hr, plant_head, ru_user, ru_approve, hr_user, hr_approve, ceo_user, ceo_approve, status) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)`

    const values = [
      employeeCode,
      lastWorkingDay,
      resignCause,
      requestReleaseDate,
      userBranchHr,
      userPlantHead,
      reportUser,
      0,
      userHrHead,
      0,
      userCEO,
      0,
      0
    ]

    const userRow = await db.query(sql, values)

    /* const [result] = await db.query('SELECT LAST_INSERT_ID() as id')
    const lastInsertId = result[0].id

    if (lastInsertId > 0) {
      const sql = `INSERT INTO hr_resignation_forowarding(reg_id, resignation_by,access_user, is_approved) VALUES (?,?,?,?)`
      const values = [lastInsertId, employeeCode, reportUser, 0]

      await db.query(sql, values)
    }
 */
    const response = NextResponse.json({
      message: 'Application saved successfully. We will get back to you soon.',
      success: true,
      status: 200
    })

    return response
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 })
  }
}

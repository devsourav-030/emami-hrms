import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()

    const {
      userType,
      hr_head_approve,
      hr_head_comment,
      department_head_approve,
      department_head_comment,
      report_user_approve,
      report_user_comment,
      reg_id
    } = reqBody

    const db = await createConnection()

    if (userType == 'RU') {
      if (report_user_approve == 2) {
        const sql = `UPDATE hr_resignation_register SET report_user_comment = ?, report_user_approve = ?, status = ? WHERE reg_id = ?`

        const values = [report_user_comment, report_user_approve, 3, reg_id]

        await db.query(sql, values)
      } else {
        const sql = `UPDATE hr_resignation_register SET report_user_comment = ?, report_user_approve = ?, status = ? WHERE reg_id = ?`

        const values = [report_user_comment, report_user_approve, 2, reg_id]

        await db.query(sql, values)
      }
    }

    if (userType == 'DH') {
      if (department_head_approve == 2) {
        const sql = `UPDATE hr_resignation_register SET department_head_comment = ?, department_head_approve = ?, status = ? WHERE reg_id = ?`

        const values = [department_head_comment, department_head_approve, 3, reg_id]

        await db.query(sql, values)
      } else {
        const sql = `UPDATE hr_resignation_register SET department_head_comment = ?, department_head_approve = ?, status = ? WHERE reg_id = ?`

        const values = [department_head_comment, department_head_approve, 2, reg_id]

        await db.query(sql, values)
      }
    }

    if (userType == 'hr') {
      if (hr_head_approve == 2) {
        const sql = `UPDATE hr_resignation_register SET hr_head_comment = ?, hr_head_approve = ?, status = ? WHERE reg_id = ?`

        const values = [hr_head_comment, hr_head_approve, 3, reg_id]

        await db.query(sql, values)
      } else {
        const sql = `UPDATE hr_resignation_register SET hr_head_comment = ?, hr_head_approve = ?, status = ? WHERE reg_id = ?`

        const values = [hr_head_comment, hr_head_approve, 1, reg_id]

        await db.query(sql, values)
      }
    }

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

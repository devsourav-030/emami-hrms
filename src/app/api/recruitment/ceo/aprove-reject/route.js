import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()

    const { ceo_comment, ceo_approved_user, id } = reqBody

    const db = await createConnection()

    if (ceo_approved_user === 2) {
      const sql = `UPDATE hr_job_openings 
      SET ceo_comment = ?, ceo_approved_user = ?, status = ? WHERE id = ?`

      const values = [ceo_comment, ceo_approved_user, 2, id]

      await db.query(sql, values)
    } else {
      const sql = `UPDATE hr_job_openings 
      SET ceo_comment = ?, ceo_approved_user = ?, status = ? WHERE id = ?`

      const values = [ceo_comment, ceo_approved_user, 1, id]

      await db.query(sql, values)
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

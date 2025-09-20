import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()

    const { plant_head_comment, plant_head_approved_user, id } = reqBody

    const db = await createConnection()

    if (plant_head_approved_user === 2) {
      const sql = `UPDATE hr_job_openings 
      SET plant_head_comment = ?, plant_head_approved_user = ?, status = ? WHERE id = ?`

      const values = [plant_head_comment, plant_head_approved_user, 2, id]

      await db.query(sql, values)
    } else {
      const sql = `UPDATE hr_job_openings 
      SET plant_head_comment = ?, plant_head_approved_user = ? WHERE id = ?`

      const values = [plant_head_comment, plant_head_approved_user, id]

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

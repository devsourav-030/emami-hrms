import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()
    const { reg_id, upload_file, uploded_on } = reqBody

    const db = await createConnection()

    const sqlUpdate = `UPDATE hr_resignation_register SET is_uploded = ?,upload_file=?,uploded_on=? WHERE reg_id = ?`
    const valuesUpdate = [1, upload_file, uploded_on, reg_id]

    await db.query(sqlUpdate, valuesUpdate)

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

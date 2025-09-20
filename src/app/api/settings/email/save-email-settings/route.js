import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()

    const {
      authValue,
      mail_dispaly_name,
      mail_host,
      mail_password,
      mail_port,
      mail_protocol,
      mail_security,
      mail_sender_id,
      mail_username
    } = reqBody

    const db = await createConnection()

    const sql = `UPDATE hr_email_settings SET mail_protocol=? ,email_auth=? ,mail_host=? ,mail_port=? ,mail_sender_id=? ,mail_username=? ,mail_password=? ,mail_security=? ,mail_dispaly_name=? WHERE id=1 `

    const values = [
      mail_protocol,
      authValue,
      mail_host,
      mail_port,
      mail_sender_id,
      mail_username,
      mail_password,
      mail_security,
      mail_dispaly_name
    ]

    const userRow = await db.query(sql, values)

    

    const response = NextResponse.json({
      message: 'Email Settings updated successfully!',
      success: true,
      status: 200
    })

    return response
  } catch (error) {
    // console.log("Error while login user.", error);
    return NextResponse.json({ error: error.message })
  }
}

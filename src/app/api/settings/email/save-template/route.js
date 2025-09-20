import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()

    const { template_name, template_type, template_subject, template_body, template_status } = reqBody

    const db = await createConnection()

    const sql = `INSERT INTO hr_mail_templates (template_name, template_type, template_subject, template_body, template_status
        ) VALUES (?, ?, ?, ?, ?)`

    const values = [template_name, template_type, template_subject, template_body, template_status]

    await db.query(sql, values)

    

    //console.log(userRow);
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

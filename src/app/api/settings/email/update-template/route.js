import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()

    const { template_name, template_type, template_subject, template_body, template_status, id } = reqBody

  
    const db = await createConnection()

    const sql = `UPDATE hr_emil_templates 
        SET template_name = ?, template_type = ?, template_subject = ?, template_body = ?, template_status = ? WHERE id = ?`

    const values = [template_name, template_type, template_subject, template_body, template_status, id]

    await db.query(sql, values)
    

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

import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function GET(req) {
  //  console.log("ok boss");
  try {
    const db = await createConnection()

    const sql =
      'SELECT hr_mail_templates.*,hr_mail_template_types.type_name as template_type_name FROM hr_mail_templates LEFT JOIN hr_mail_template_types ON hr_mail_templates.template_type = hr_mail_template_types.id'

    const [rows] = await db.query(sql)

    

    return NextResponse.json(rows)
  } catch (error) {
    console.log(error)

    return NextResponse.json({ error: error.message })
  }
}

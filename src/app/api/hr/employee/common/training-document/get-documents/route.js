import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()

    const {
      userID
    } = reqBody

    //console.log(reqBody);
    const db = await createConnection()

    const sql = `SELECT d.*, t.type_name, t.is_training
    FROM hr_employee_documents AS d
    INNER JOIN hr_document_types AS t
      ON d.doc_type_id = t.doctypeid
    WHERE t.is_training = 1
      AND d.employee_id = ?`

    const [rows] = await db.query(sql, [userID]);
    //console.log(rows);
    return NextResponse.json(rows)
  } catch (error) {
    //console.log(error);
    return NextResponse.json({ error: error.message })
  }
}


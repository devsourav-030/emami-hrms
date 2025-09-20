import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const modifiedby = 0

  try {
    const reqBody = await req.json()

    const {
      employee_id,
      category_id,
    documentTitle,
    fileName,
    } = reqBody
 //return;
    const db = await createConnection()

    const sql = `INSERT INTO hr_employee_documents (document_name, file_name, employee_id, doc_type_id) 
                 VALUES (?, ?, ?, ?)`

    const values = [documentTitle, fileName,  employee_id, category_id]
    const [userRow] = await db.query(sql, values)


    // Check if data was successfully inserted
    if (userRow.affectedRows > 0) {
      return NextResponse.json({
        message: 'Request successfuly saved',
        success: true,
        status: 200
      })
    } else {
      return NextResponse.json({
        message: 'Unable to save request',
        success: false,
        status: 400
      })
    }
  } catch (error) {
    console.error('Error while saving data:', error)

    return NextResponse.json({
      message: error.code,
      success: false,
      status: error.errno,
      error: error.message
    })
  }
}

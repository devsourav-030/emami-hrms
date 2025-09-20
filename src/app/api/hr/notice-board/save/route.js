import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const modifiedby = 0

  try {
    const reqBody = await req.json()

    const { parrent_id, title, post_description, type, isActive, branch, start_date, employee_id, end_date, medical } = reqBody

    const db = await createConnection()

    const sql = `INSERT INTO hr_notice_board (parrent_id,title, post_description, type, is_active, notice_for, employee_id, start_date, end_date) VALUES (?,?,?,?,?,?,?,?,?)`

    const values = [parrent_id, title, post_description, type, isActive, branch, employee_id, start_date, end_date]
    const [userRow] = await db.query(sql, values)
    const lastMID = userRow.insertId

    if (lastMID > 0) {
      // Insert medical files (using for...of to handle async operations)
      if (medical && medical.length > 0) {
        for (const file of medical) {
          const fileInsertQuery = `INSERT INTO hr_notice_board_files (nid,upload_file_name) VALUES (?, ?)`

          await db.query(fileInsertQuery, [lastMID, file])
        }
      }
    }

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

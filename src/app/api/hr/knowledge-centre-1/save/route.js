import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()

    const { parrent_id, title, post_description, isActive, employee_id, site_url, noticeFile } = reqBody

    const db = await createConnection()

    // Insert into hr_knowledge_centre
    const sql = `INSERT INTO hr_knowledge_centre (parrent_id, title, post_description,  type, site_url, employee_id, is_active) 
                 VALUES (?, ?,?,?,?,?,?)`

    const values = [parrent_id, title, post_description, 'P', site_url, employee_id, isActive]
    const [userRow] = await db.query(sql, values)
    const lastMID = userRow.insertId

    if (lastMID > 0) {
      // Insert noticeFile files (using for...of to handle async operations)
      if (noticeFile && noticeFile.length > 0) {
        for (const file of noticeFile) {
          const fileInsertQuery = `INSERT INTO hr_knowledge_centre_files (knid,upload_file_name) VALUES (?, ?)`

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

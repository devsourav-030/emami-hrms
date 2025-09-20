import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()
    const { polid, title, post_description, medical } = reqBody
    const db = await createConnection()
    const sqlUpdate = `UPDATE hr_policy SET title = ?,post_description=? WHERE polid = ?`
    const valuesUpdate = [title, post_description, polid]

    const [userRow] = await db.query(sqlUpdate, valuesUpdate)

    if (medical && medical.length > 0) {
      //DROP ALL OLD DATA
      const DEL = `DELETE FROM hr_policy_files WHERE polid='${polid}'`

      await db.query(DEL)

      for (const file of medical) {
        const fileInsertQuery = `INSERT INTO hr_policy_files (polid,upload_file_name) VALUES (?,?)`

        await db.query(fileInsertQuery, [polid, file])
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

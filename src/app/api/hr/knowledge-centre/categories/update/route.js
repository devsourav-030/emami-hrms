import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()
    const { knid, title, parrent_id, category_image } = reqBody
    const db = await createConnection()
    const sqlUpdate = `UPDATE hr_knowledge_centre SET title = ?, parrent_id=?,category_image=? WHERE knid = ?`
    const valuesUpdate = [title, parrent_id, category_image, knid]
    const [userRow] = await db.query(sqlUpdate, valuesUpdate)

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

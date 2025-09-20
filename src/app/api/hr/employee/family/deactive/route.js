import { NextResponse } from 'next/server'
import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()
    const { id , is_active } = reqBody

    const db = await createConnection()
    
    //console.log('Request body:', reqBody)
    const sql = `UPDATE hr_family_member SET is_active = ? WHERE fid = ?`
    const values = [is_active, id]

    const [userRow] = await db.query(sql, values)

    if (userRow.affectedRows > 0) {
      return NextResponse.json({
        message: 'Request successfully saved',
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
      status: error.errno || 500,
      error: error.message
    })
  }
}

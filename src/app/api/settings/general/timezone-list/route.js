import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function GET(req) {
  try {
    const db = await createConnection()
    const sql = 'SELECT * FROM hr_timezones'
    const recordSet = await db.query(sql)

    

    // console.log(recordSet);
    const response = NextResponse.json({
      message: 'Data Extracted',
      success: true,
      status: 200,
      data: recordSet
    })

    return response
  } catch (error) {
    console.log('Error while login user.', error)

    return NextResponse.json({ error: error.message })
  }
}

import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()
    const { reg_id, userIDs } = reqBody

    // Validate input
    if (!reg_id || !Array.isArray(userIDs) || userIDs.length === 0) {
      return NextResponse.json({ error: 'Invalid input data' }, { status: 400 })
    }

    const db = await createConnection()

    // Construct SQL query
    const userIDsString = userIDs.map(id => `'${id}'`).join(',')

    const sql = `
      SELECT access_user 
      FROM hr_resignation_forowarding 
      WHERE reg_id = ? 
      AND access_user IN (${userIDsString})
    `

    // Execute the query
    const [rows] = await db.query(sql, [reg_id])

    // Process the response
    const filteredUserIDs = userIDs.filter(id => !rows.some(row => row.access_user === id))

    return NextResponse.json({ filteredUserIDs })
  } catch (error) {
    console.error('Error in /api/hr/check-access-user:', error)

    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

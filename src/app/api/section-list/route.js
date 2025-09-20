import { createConnection } from '@configs/dbConnect'

import { NextResponse } from 'next/server'

export async function POST(req) {
  const reqBody = await req.json()
  const { departmentId } = reqBody
  console.log(departmentId);
  
  try {
    const db = await createConnection()
    const sql = `SELECT * FROM hr_departments WHERE parent_id=?`
    const [rows] = await db.query(sql, [departmentId])
    return NextResponse.json(rows)
  } catch (error) {
    console.log(error)
    return NextResponse.json({ error: error.message })
  }
}

import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()
    const { employeeID, relationID } = reqBody
    const db = await createConnection()

    const sql = `
      SELECT hr_family_member.*, hr_family.name AS relation_name 
      FROM hr_family_member 
      JOIN hr_family ON hr_family_member.family_id = hr_family.id 
      WHERE hr_family_member.employee_id = ? 
      AND hr_family_member.fid = ?
      ORDER BY hr_family_member.fid ASC
    `

    const [rows] = await db.query(sql, [employeeID, relationID])

    return NextResponse.json(rows)
  } catch (error) {
    console.error('Error fetching data:', error)

    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

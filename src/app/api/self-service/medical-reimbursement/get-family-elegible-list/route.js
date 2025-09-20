import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()
    const { employeeID } = reqBody

    if (!employeeID) {
      return NextResponse.json({ error: 'Missing user_id parameter' }, { status: 400 })
    }

    const db = await createConnection()

    const sql = `SELECT 
  hr_family_member.*, 
  hr_family.name AS relation_name 
FROM 
  hr_family_member 
JOIN 
  hr_family ON hr_family_member.family_id = hr_family.id 
WHERE 
  hr_family_member.employee_id = ? 
  AND hr_family_member.is_active = '1'
  AND (
    hr_family_member.family_id NOT IN (2, 3) 
    OR TIMESTAMPDIFF(YEAR, hr_family_member.family_dob, CURDATE()) <= 25
  )
ORDER BY 
  hr_family_member.fid DESC`

    const [rows] = await db.query(sql, [employeeID])

    return NextResponse.json(rows)
  } catch (error) {
    console.error(error)

    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

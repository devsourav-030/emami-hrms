import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  //  console.log("ok boss");
  try {
    const reqBody = await req.json()

    const { userID } = reqBody
    const db = await createConnection()

    const sql = `SELECT COUNT(*) AS total_applications, 
        SUM(CASE WHEN is_approved = 1 THEN 1 ELSE 0 END) AS approved_applications, 
        SUM(CASE WHEN is_approved = 0 THEN 1 ELSE 0 END) AS pending_applications, 
        SUM(CASE WHEN is_approved = 4 THEN 1 ELSE 0 END) AS withdrall_applications, 
        SUM(CASE WHEN is_approved = 2 THEN 1 ELSE 0 END) AS rejected_applications
        FROM hr_resignation_forowarding  WHERE hr_resignation_forowarding.access_user=?`

    const [rows] = await db.query(sql, [userID])

    return NextResponse.json(rows)
  } catch (error) {
    console.log(error)

    return NextResponse.json({ error: error.message })
  }
}

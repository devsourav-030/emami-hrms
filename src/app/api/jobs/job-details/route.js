import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()
    const { jobID } = reqBody

    const db = await createConnection()

    const sql = `SELECT hr_job_openings.*, hr_business_unit.bunit_name FROM hr_job_openings
    LEFT JOIN hr_business_unit ON hr_job_openings.business_unit = hr_business_unit.bid
    where hr_job_openings.id=?`

    const [rows] = await db.query(sql, [jobID])

    return NextResponse.json(rows)
  } catch (error) {
    //console.log(error);
    return NextResponse.json({ error: error.message })
  }
}

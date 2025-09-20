import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const db = await createConnection()

    const sql = `SELECT id,job_title,vacancyno FROM hr_job_openings WHERE status='2'`

    const [jobData] = await db.query(sql)

    const [employeeLists] = await db.query(
      `SELECT emp_sap_id,prefix,firstname,lastname FROM hr_employees WHERE is_active='1'`
    )

    return NextResponse.json({
      success: true,
      jobData: jobData, // Return first row if exists
      employeeLists: employeeLists
    })
  } catch (error) {
    console.log(error)

    return NextResponse.json({ error: error.message })
  }
}

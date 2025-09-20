import { NextResponse } from 'next/server'

import dayjs from 'dayjs'

import { createConnection } from '@configs/dbConnect'

export async function GET(req) {
  try {
    const db = await createConnection()

    // Corrected SQL: ORDER BY instead of OREDER BY
    const sql = 'SELECT id FROM hr_job_openings ORDER BY id DESC LIMIT 1'
    const [rows] = await db.query(sql)

    // Calculate next id: if no record exists, nextId defaults to 1
    const nextId = (rows.length > 0 ? Number(rows[0].id) : 0) + 1

    // Determine financial year:
    // Assuming financial year starts in April.
    const today = dayjs()
    const currentMonth = today.month() + 1 // dayjs months are 0-indexed
    let financialYearStart, financialYearEnd

    if (currentMonth < 4) {
      financialYearStart = today.year() - 1
      financialYearEnd = today.year()
    } else {
      financialYearStart = today.year()
      financialYearEnd = today.year() + 1
    }

    const vacancyCode = `EM-${financialYearStart}${financialYearEnd}/${nextId}`

    return NextResponse.json({ vacancyCode })
  } catch (error) {
    console.error('Error fetching vacancy code:', error)

    return NextResponse.json({
      error: error.message,
      success: false
    })
  }
}

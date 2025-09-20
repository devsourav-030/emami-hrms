import { NextResponse } from 'next/server'
import { createConnection } from '@configs/dbConnect'
import dayjs from 'dayjs'

export async function POST(req) {
  try {
    // Parse the request body
    const reqBody = await req.json()
    const { holiday_name, holiday_date, business_unit_id } = reqBody

    // Validate required fields
    if (!holiday_name || !holiday_date || !business_unit_id) {
      return NextResponse.json({ success: false, error: 'All fields are required' }, { status: 400 })
    }

    // Convert holiday_date from 'DD-MM-YYYY' to 'YYYY-MM-DD' format for MySQL storage
    const formattedDate = dayjs(holiday_date, 'DD-MM-YYYY').format('YYYY-MM-DD')

    // Calculate holiday_dayname and holiday_year using Day.js
    const holiday_dayname = dayjs(formattedDate).format('dddd')
    const holiday_year = dayjs(formattedDate).year()

    // Connect to the database
    const db = await createConnection()
    
    // SQL Query for inserting the holiday
    const sql = `
      INSERT INTO hr_holidays (business_unit_id, date, name, day_name, year) 
      VALUES (?, ?, ?, ?, ?)
    `

    // Execute the insert query with values
    const values = [business_unit_id, formattedDate, holiday_name, holiday_dayname, holiday_year]
    await db.query(sql, values)

    // Retrieve the last inserted ID
    const [result] = await db.query('SELECT LAST_INSERT_ID() as id')
    const lastInsertId = result[0].id

    // Return success response
    return NextResponse.json({
      message: 'Holiday saved successfully.',
      success: true,
      status: 200,
      lastInsertId
    })
  } catch (error) {
    console.error('Error saving holiday:', error)
    return NextResponse.json({ success: false, error: error.message }, { status: 400 })
  }
}

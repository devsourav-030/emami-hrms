import { NextResponse } from 'next/server'
import { createConnection } from '@configs/dbConnect'
import dayjs from 'dayjs';
export async function POST(req) {
  try {
    const reqBody = await req.json()

    // Destructure the fields you need to update
    const {
      holiday_id,
      business_unit_id,
      holiday_date,
      holiday_name,
      holiday_dayname,
      
    } = reqBody
    const holiday_year = dayjs(holiday_date).year()

    // Establish DB connection
    const db = await createConnection()

    // Prepare your UPDATE statement
    // Note: We assume you don't want to overwrite created_time
    // and you do want to set modified_time to NOW().
    const sql = `
      UPDATE hr_holidays
      SET 
        business_unit_id = ?, 
        date = ?, 
        name = ?, 
        day_name = ?, 
        year = ?, 
        modified_time = NOW()
      WHERE id = ?
    `

    // Values in the same order as your placeholders
    const values = [
      business_unit_id,
      holiday_date,
      holiday_name,
      holiday_dayname,
      holiday_year,
      holiday_id
    ]

    // Execute the query
    await db.query(sql, values)

    // Return a success response
    return NextResponse.json({
      message: 'Holiday updated successfully',
      success: true,
      status: 200
    })
  } catch (error) {
    console.error('Error while updating holiday:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

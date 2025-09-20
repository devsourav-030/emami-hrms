import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const db = await createConnection()

    // Parse request body for the start and end dates
    const { start_date, end_date } = await req.json()

    const isValidDate = date => /^\d{4}-\d{2}-\d{2}$/.test(date)

    if (!start_date || !end_date || !isValidDate(start_date) || !isValidDate(end_date)) {
      return NextResponse.json({
        success: false,
        message: 'Start date and end date are required in YYYY-MM-DD format.'
      })
    }

    // SQL query with placeholders for parameterized queries
    const sql = `
      SELECT 
        hr_travel_expense_request.*,
        hr_employees.prefix,
        hr_employees.firstname,
        hr_employees.lastname,
        hr_employees.department,
        hr_employees.job_title,
        hr_approval_status.status_name
      FROM 
        hr_travel_expense_request
      LEFT JOIN 
        hr_employees 
        ON hr_travel_expense_request.employee_id = hr_employees.emp_sap_id
      LEFT JOIN 
        hr_approval_status 
        ON hr_travel_expense_request.status = hr_approval_status.sid
      WHERE 
        date(hr_travel_expense_request.created_time) BETWEEN ? AND ?
      ORDER BY 
        hr_travel_expense_request.travell_exp_id DESC;
    `

    // Execute the query with start and end dates
    const [rows] = await db.query(sql, [start_date, end_date])

    return NextResponse.json(rows)

    // Handle empty results
    if (!rows.length) {
      return NextResponse.json({
        success: true,
        message: 'No data found for the given date range.',
        data: []
      })
    }

    // Return successful response
    return NextResponse.json({
      success: true,
      data: rows
    })
  } catch (error) {
    console.error('Error while fetching data:', error)

    // Handle database connection errors
    if (error.code === 'ECONNREFUSED') {
      return NextResponse.json({
        message: 'Database connection was refused.',
        success: false,
        status: 500
      })
    }

    // Generic error response
    return NextResponse.json({
      message: error.code || 'Database error',
      success: false,
      status: error.errno || 500,
      error: error.message
    })
  }
}

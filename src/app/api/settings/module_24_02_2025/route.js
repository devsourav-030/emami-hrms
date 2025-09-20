import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function GET() {
  let db

  try {
    // Establishing a connection to the database
    db = await createConnection()

    // SQL query to fetch active records
    const sql = 'SELECT * FROM hr_module WHERE is_active = 1'
    const [rows] = await db.query(sql) // Assuming you're using a library like MySQL2, where query returns an array of rows

    // Returning the result as JSON
    return NextResponse.json(rows)
  } catch (error) {
    // Log the error with useful details
    console.error('Error while fetching data from database:', error)

    // Returning a JSON error response with an appropriate status code
    return NextResponse.json(
      { error: 'Failed to fetch data', message: error.message },
      { status: 500 } // Respond with status 500 for server errors
    )
  } finally {
    /*  if (db) {
      // Ensure the database connection is closed
      await db.end()
    } */
  }
}

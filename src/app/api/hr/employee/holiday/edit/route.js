import { NextResponse } from 'next/server';
import { createConnection } from '@configs/dbConnect';

export async function POST(req) {
  try {
    const reqBody = await req.json();
    const { id } = reqBody;

    if (!id) {
      return NextResponse.json({
        success: false,
        message: 'ID is required',
      }, { status: 400 });
    }

    const db = await createConnection();
    

    const sql = `SELECT * FROM hr_holidays WHERE id = ?`;
    const [rows] = await db.query(sql, [id]);

   
    return NextResponse.json({
      success: true,
      holidayDetails: rows.length > 0 ? rows[0] : null, // Return first row
    });
  } catch (error) {
    console.error('Error fetching holiday:', error);

    return NextResponse.json({
      success: false,
      message: 'Internal Server Error',
      error: error.message,
    }, { status: 500 });
  }
}

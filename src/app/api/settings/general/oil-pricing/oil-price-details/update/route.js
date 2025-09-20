import { NextResponse } from 'next/server';
import { createConnection } from '@configs/dbConnect';

export async function POST(req) {
  try {
    const reqBody = await req.json();
    const { fuel_price, jour_id } = reqBody; 

  
   
    const db = await createConnection();

    // Corrected SQL Query
    const sql = `UPDATE hr_mode_of_journy SET ta_per_km = ? WHERE jour_type_id = ?`;
    const [result] = await db.query(sql, [fuel_price, jour_id]); 

    if (result.affectedRows > 0) {
      return NextResponse.json({
        message: 'Request successfully saved',
        success: true,
        status: 200,
      });
    } else {
      return NextResponse.json({
        message: 'Unable to save request',
        success: false,
        status: 400,
      });
    }
  } catch (error) {
    console.error('Error while saving data:', error);

    return NextResponse.json({
      message: error.message,
      success: false,
      status: 500, // Use 500 for server errors
      error: error.code,
    });
  }
}

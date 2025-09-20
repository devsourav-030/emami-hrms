import { NextResponse } from 'next/server';
import { createConnection } from '@configs/dbConnect';

export async function POST(req) {
  try {
    // Extract query parameters instead of using req.json()
    const reqBody = await req.json()
    const { id } = reqBody

  ;

    const db = await createConnection();
    const sql = 'SELECT * FROM hr_mode_of_journy WHERE parrent_id=4 AND is_active=1 AND jour_type_id=?'

    const rows = await db.query(sql, [id]);
   
    return NextResponse.json({
      success: true,
      listItems: rows
    });
  } catch (error) {
    console.error('Error while fetching data:', error);

    return NextResponse.json({
      success: false,
      message: error.code,
      status: error.errno,
      error: error.message
    }, { status: 500 });
  }
}

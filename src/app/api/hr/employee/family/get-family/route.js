import { NextResponse } from 'next/server';
import { createConnection } from '@configs/dbConnect';

export async function POST(req) {
  try {
     //const { searchParams } = new URL(req.url);
     const reqBody = await req.json()
    const { user_id } = reqBody
     //const employeeId = searchParams.get('user_id');

    if (!user_id) {
      return NextResponse.json({ error: "Missing user_id parameter" }, { status: 400 });
    }

    const db = await createConnection();

    const sql = `SELECT hr_family_member.*, hr_family.name AS relation_name FROM hr_family_member JOIN hr_family ON hr_family_member.family_id = hr_family.id WHERE hr_family_member.employee_id = ?  ORDER BY hr_family_member.fid DESC`;

    const [rows] = await db.query(sql, [user_id]);
    
    return NextResponse.json(rows);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

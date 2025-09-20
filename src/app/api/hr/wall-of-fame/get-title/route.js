import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json(); // ✅ request is now defined
    const { wallid } = reqBody;

    const db = await createConnection();
    const sql = `SELECT event_title FROM hr_wall_of_fame WHERE wallid = ? AND is_active = 1`;
    const [rows] = await db.query(sql, [wallid]); // ✅ wallid inside array

    return NextResponse.json(rows); // rows is an array
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}


import { NextResponse } from "next/server";
import { createConnection } from '@configs/dbConnect'

export async function POST(req) {

  try {
    const reqBody = await req.json();
    const {

      id

    } = reqBody;
    const db = await createConnection();

    const sql = "DELETE FROM hr_holidays WHERE id= ?"
    const values = [
      id
    ];
    const userRow = await db.query(sql, values);
    console.log(userRow);
    
    const response = NextResponse.json({
      message: "Delete successful",
      success: true,
      status: 200,
    })
    return response;
  } catch (error) {
    console.log("Error while login user.", error);
    return NextResponse.json({ error: error.message })
  }


}

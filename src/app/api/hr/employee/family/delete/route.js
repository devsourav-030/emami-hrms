import { NextResponse } from "next/server";
import { createConnection } from "@configs/dbConnect";

export async function POST(req) {
  try {
    const reqBody = await req.json();
    const { id } = reqBody;

    if (!id) {
      return NextResponse.json({ error: "ID is required" }, { status: 400 });
    }

    const db = await createConnection();
    const sql = "DELETE FROM hr_family_member WHERE fid = ?";
    const values = [id];

    const [result] = await db.query(sql, values);

    if (result.affectedRows === 0) {
      return NextResponse.json({ error: "Record not found" }, { status: 404 });
    }

    return NextResponse.json(
      { message: "Delete successful", success: true },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error while deleting family member:", error);
    return NextResponse.json(
      { error: "Internal Server Error", details: error.message },
      { status: 500 }
    );
  }
}

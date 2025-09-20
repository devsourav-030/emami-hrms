import { createConnection } from "@configs/dbConnect";
import { NextResponse } from "next/server";
import bcryptjs from "bcryptjs";

export async function POST(req) {
  try {
    const reqBody = await req.json();
    const { newPassword, id, username } = reqBody;
    const db = await createConnection();
    const sql = "SELECT * FROM hr_employees WHERE emp_sap_id=? AND id=?";
    const userRow = await db.query(sql, [username, id]);
    const userData = userRow[0];
    if (userData.length > 0) {
      // Hash the new password before updating
      const hashedNewPassword = await bcryptjs.hash(newPassword, 10);

      // Update the password in the database
      const updateSql = "UPDATE hr_employees SET password=?,is_fst_login=? WHERE id=?";
      await db.query(updateSql, [hashedNewPassword, 0, id]);
      // Respond with success message
      return NextResponse.json({
        message: "Password successfully changed",
        success: true,
        status: 200,
      });
    } else {
      // If user does not exist
      return NextResponse.json(
        { error: "User does not exist" },
        { status: 400 }
      );
    }
  } catch (error) {
    console.log("Error while changing password:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

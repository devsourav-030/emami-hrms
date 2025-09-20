import { createConnection } from "@configs/dbConnect";
import { NextResponse } from "next/server";
import bcryptjs from "bcryptjs";

export async function POST(req) {
  try {
    const reqBody = await req.json();
    const { newPassword, username } = reqBody;

    // Connect to the database
    const db = await createConnection();

    // Fetch user by username (from the token)
    const sql = "SELECT * FROM hr_employees WHERE emp_sap_id=?";
    const userRow = await db.query(sql, [username]);
    const userData = userRow[0];

    // if (userData.length > 0) {
    //   // Check if the current password matches the user's stored password
    //   const validPassword = await bcryptjs.compare(
    //     currentPassword,
    //     userData[0].password
    //   );

    //   if (!validPassword) {
    //     return NextResponse.json(
    //       { error: "Invalid current password" },
    //       { status: 400 }
    //     );
    //   }

      // Hash the new password before updating
      const hashedNewPassword = await bcryptjs.hash(newPassword, 10);

      // Update the password in the database
      const updateSql = "UPDATE hr_employees SET is_fst_login='1', password=? WHERE emp_sap_id=?";
      await db.query(updateSql, [hashedNewPassword, username]);

      // Respond with success message
      return NextResponse.json({
        message: "Password successfully changed",
        success: true,
        status: 200,
      });
    
  } catch (error) {
    console.log("Error while changing password:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

import { createConnection } from "@configs/dbConnect";
import { NextResponse } from "next/server";


export async function POST(req) {

  try {
    // Parse JSON body
    const reqBody = await req.json();
    //  console.log("Request Body:", reqBody);

    // Destructure the data
    const { approvalStatus, comments } = reqBody.updateData;
    const modeid = reqBody.modeid;

    // Assuming you have a function to create a DB connection
    const db = await createConnection();

    // SQL Query
    const sql = `
            UPDATE hr_advance_requisition SET hr_approved=?, hr_comments=? WHERE id=?
        `;

    const result = await db.query(sql, [approvalStatus, comments, modeid]);

    // Return response
    const response = NextResponse.json({
      message: "Save successful",
      success: true,
      status: 200,
    });
    return response;
  } catch (error) {
    console.log("Error while processing request:", error);
    return NextResponse.json({ error: error.message });
  }
}

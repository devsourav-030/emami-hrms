import { createConnection } from "@configs/dbConnect";
import { NextResponse } from "next/server";


export async function POST(req) {
  console.log(req)

  try {
    const reqBody = await req.json();

    const {
      reason,
      purpose,
      journy_date,
      distance,
      destination_to,
      return_date,
      starting_from,
      visitor_number

    } = reqBody.updateformData;
    const db = await createConnection();

    const sql = `INSERT INTO hr_vehicle_request ( name, designation, reason, purpose, journy_date, distance, destination_to, return_date, starting_from, visitor_number, reporting_id,createdby,hr_reporting_id,account_reporting_id
        ) VALUES ( ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ? ,?, ? )`;
    const values = [
      reqBody.userFullName, reqBody.userJobTitle, reason, purpose, journy_date, distance, destination_to, return_date, starting_from, visitor_number, reqBody.userReportingSAPEmpId, reqBody.UserName, reqBody.userHrHead, reqBody.userAccountHead
    ];
    const userRow = await db.query(sql, values);
    if (userRow[0].affectedRows > 0) {
      const response = NextResponse.json({
        message: "Save successful",
        success: true,
        status: 200,
      })
      return response;
    } else {
      const response = NextResponse.json({
        message: "data not save",
        success: false,
        status: 400,
      })
      return response;
    }
  } catch (error) {
    console.log("Error while login user.", error);
    return NextResponse.json({
      message: error.code,
      success: false,
      status: error.errno,
      error: error.message
    })
  }
}

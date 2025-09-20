import { createConnection } from "@configs/dbConnect";
import { NextResponse } from "next/server";


export async function POST(req) {


  try {
    const reqBody = await req.json();


    const db = await createConnection();

    const sql = `INSERT INTO hr_advance_requisition ( name, total_bill_amount,purpose, employe_id, designation, department, hr_reporting_id ,account_reporting_id,  reporting_id, createdby
        ) VALUES ( ?, ?, ?, ?, ?, ?, ? ,?,? ,? )`;
    const values = [
      reqBody.userFullName, reqBody.totalBillAmount, reqBody.purpose, reqBody.UserName, reqBody.userJobTitle, reqBody.department, reqBody.userHrHead, reqBody.userAccountHead, reqBody.userReportingSAPEmpId, reqBody.UserName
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

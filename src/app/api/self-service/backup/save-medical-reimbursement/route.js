import { createConnection } from "@configs/dbConnect";
import { NextResponse } from "next/server";


export async function POST(req) {
    console.log(req)
    const modifiedby = 0

    try {
        const reqBody = await req.json();
        const {

            totalBillAmount,
            approvalYear,
            medical

        } = reqBody.formData;

        const db = await createConnection();

        const sql = `INSERT INTO hr_medical_reimbursement ( name,madical_file, total_bill_amount, employe_id, designation, approva_year, hr_reporting_id ,account_reporting_id,  reporting_id, createdby, modifiedby
        ) VALUES ( ?, ?, ?, ?, ?, ?, ? ,?,?,?,?)`;
        const values = [
            reqBody.userFullName, medical, totalBillAmount, reqBody.UserName, reqBody.userJobTitle, approvalYear, reqBody.userHrHead, reqBody.userAccountHead, reqBody.userReportingSAPEmpId, reqBody.UserName, modifiedby
        ];
        const userRow = await db.query(sql, values);
        const response = NextResponse.json({
            message: "Save successful",
            success: true,
            status: 200,
        })
        return response;
    } catch (error) {
        console.log("Error while login user.", error);
        return NextResponse.json({ error: error.message })
    }
}

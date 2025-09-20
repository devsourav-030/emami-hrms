import { createConnection } from "@/configs/dbConnect";
import { NextResponse } from "next/server";

export async function POST(req) {
    try {
        const db = await createConnection();
        const data = await req.json();
        const { userID, one_apprisal_approver, two_apprisal_approver } = data;

        // Build the SET clause and values
        const setClause = "one_apprisal_approver = ?, two_apprisal_approver = ?";
        const sql = `UPDATE hr_employees SET ${setClause} WHERE emp_sap_id = ?`;
        const values = [one_apprisal_approver, two_apprisal_approver, userID];

        // Execute the query
        const [result] = await db.query(sql, values);

        return NextResponse.json({ success: true, result });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
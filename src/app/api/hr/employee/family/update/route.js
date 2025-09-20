import { createConnection } from "@configs/dbConnect";
import { NextResponse } from "next/server";

export async function POST(req) {
    let db;
    try {
        // Parse request body
        const reqBody = await req.json();
        const { id, employee_id, family_id, family_name, family_dob } = reqBody;

        // Establish database connection
        db = await createConnection();

        // Corrected SQL query for UPDATE
        const sql = `UPDATE hr_family_member SET family_id = ?, family_name = ?, family_dob = ? WHERE fid = ? AND employee_id = ?`;
        const values = [family_id, family_name, family_dob, id, employee_id];

        // Execute query
        const [result] = await db.query(sql, values);

        // Return success response
        return NextResponse.json({ success: true, affectedRows: result.affectedRows });
    } catch (error) {
        console.error("Database error:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    } finally {
        // Optionally close the connection if needed
    }
}

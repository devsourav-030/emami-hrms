import { createConnection } from "@configs/dbConnect";
import { NextResponse } from "next/server";

export async function POST(req) {
    let db;
    try {
        // Parse request body
      
        const { employee_id, family_id, family_name, family_dob } = await req.json();

        // Validate required fields
        if (!employee_id || !family_id || !family_name || !family_dob) {
            return NextResponse.json({ error: "All fields are required!" }, { status: 400 });
        }

        // Establish database connection
        db = await createConnection();

        // Corrected SQL query
        const sql = `INSERT INTO hr_family_member 
            (employee_id, family_id, family_name, family_dob) 
            VALUES (?, ?, ?, ?)`;

        // Provide actual values
        const values = [employee_id, family_id, family_name, family_dob];

        // Execute query
        const [result] = await db.query(sql, values);

      

        // Return success response
        return NextResponse.json({ success: true, insertId: result.insertId });

    } catch (error) {
        console.error("Database error:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    } finally {
        //if (db) await ; // Ensure the connection is closed
    }
}

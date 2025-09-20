import { createConnection } from "@configs/dbConnect";
import { NextResponse } from "next/server";


export async function POST(req) {
    console.log(req)
    const modifiedby = 0

    try {
        const reqBody = await req.json();
        const {

            approvalStatus,
            comments


        } = reqBody.updateData;
        const modeid = reqBody.modeid;
        const db = await createConnection();

        const sql = `
            UPDATE hr_travelling
            SET hr_approved = ?, hr_comments = ?
            WHERE id = ?
        `;
        const result = await db.query(sql, [approvalStatus, comments, modeid]);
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


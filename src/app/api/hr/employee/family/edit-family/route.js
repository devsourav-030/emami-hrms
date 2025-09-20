import { createConnection } from "@configs/dbConnect";
import { NextResponse } from "next/server";

export async function POST(req) {
    try {
        const reqBody = await req.json();
        const { id } = reqBody;

        const db = await createConnection();
        
        const sql = `
            SELECT hr_family_member.*, hr_family.name AS relation_name 
            FROM hr_family_member 
            JOIN hr_family ON hr_family_member.family_id = hr_family.id 
            WHERE hr_family_member.fid = ? 
            ORDER BY hr_family_member.fid ASC;
        `;
        
        const [rows] = await db.query(sql, [id]);
        //console.log(rows);
        return NextResponse.json(rows);
       
    } catch (error) {
        console.log(error);
        return NextResponse.json({ error: error.message });
    }
}

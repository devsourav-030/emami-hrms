import { createConnection } from "@configs/dbConnect";
import { NextResponse } from "next/server";
export async function GET() {
   try {
        const db = await  createConnection();     
        const sql= `SELECT id, prefix, firstname, lastname, employee_Id, emp_sap_id, role_type, email, business_unit, department, job_title, is_active FROM hr_employees`;
        const [rows] = await db.query(sql);
        return NextResponse.json(rows);

   } catch (error){
    
        console.log(error);
        return NextResponse.json({error : error.message})

   }
}

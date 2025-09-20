import { createConnection } from "@configs/dbConnect";

import { NextResponse } from "next/server";




export async function GET(req) {
      //  console.log("ok boss");


   try {
        const db = await  createConnection();     
        const sql= "SELECT * FROM `hr_employees` ORDER BY `hr_employees`.`id` DESC";
        const [rows] = await db.query(sql);
        return NextResponse.json(rows);

   } catch (error){
    
        console.log(error);
        return NextResponse.json({error : error.message})

   }
}

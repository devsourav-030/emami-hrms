import { createConnection } from "@configs/dbConnect";

import { NextResponse } from "next/server";

export async function GET(req) {

   try {
        const db = await  createConnection();     
        const sql= "SELECT * FROM `hr_family` ORDER BY `hr_family`.`id` ASC";
        const [rows] = await db.query(sql);
        return NextResponse.json(rows);
        

   } catch (error){
    
        console.log(error);
        return NextResponse.json({error : error.message})

   }
}

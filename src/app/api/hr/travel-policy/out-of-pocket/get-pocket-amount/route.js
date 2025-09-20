import { NextResponse } from "next/server";

import { createConnection } from "@/configs/dbConnect";

export async function POST(req) {
  try {
    const reqBody = await req.json();
    const { grade, hours } = reqBody;

    const db = await createConnection();

    let finalGrade;

    if (["M6", "DIR"].includes(grade)) {
      finalGrade = "T";
    } else if (["M1", "M2", "M3", "M4", "M5"].includes(grade)) {
      finalGrade = "M";
    } else {
      finalGrade = "O";
    }

    const sql = `
            SELECT amount
            FROM hr_travell_outpocket_settings
            WHERE grade = ?
              AND max_hrs >= ?
              AND min_hrs <= ?
              AND is_locked = 'Y'
        `;


    const [result] = await db.query(sql, [finalGrade, hours, hours]);

    if (result.length > 0) {
      return NextResponse.json({ outOfPocketAmount: result[0].amount });
    }

    return NextResponse.json({ outOfPocketAmount: 0 }, { status: 404 });

  } catch (error) {
    console.error("Error:", error);

    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}

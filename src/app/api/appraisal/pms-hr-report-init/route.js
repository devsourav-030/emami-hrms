import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
 

    const db = await createConnection()
    const [FYY] = await db.query(`SELECT financial_year FROM hr_appraisal_configarations ORDER BY financial_year ASC`)
    const [Bunits] = await db.query(`SELECT bid,bunit_name FROM hr_business_unit ORDER BY bid ASC`)
    const [Departments] = await db.query(`SELECT * FROM hr_departments WHERE parent_id='0'`)

    return NextResponse.json({
      success: true,
      status: 200,
      FYY: FYY, // Return first row if exists
      Bunits: Bunits,
      Departments: Departments,
    })
  } catch (error) {
    //console.log(error);
    return NextResponse.json({ error: error.message })
  }
}

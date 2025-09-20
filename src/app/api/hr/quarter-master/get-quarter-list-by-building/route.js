import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const reqBody = await req.json()
  const { BuildingId, colonyID } = reqBody

  try {
    const db = await createConnection()

    const sql = `SELECT 
  hr_quarters.*, 
  hr_quarter_floor.floor_name, 
  CASE 
    WHEN hr_quarters.employee_id = 0 THEN 'NA'
    ELSE CONCAT(hr_employees.prefix, ' ', hr_employees.firstname, ' ', hr_employees.lastname)
  END AS employee_name,
  CASE 
    WHEN hr_quarters.employee_id = 0 THEN 'NA'
    ELSE hr_employees.job_title
  END AS job_title
FROM 
  hr_quarters 
  LEFT JOIN hr_employees ON hr_quarters.employee_id = hr_employees.emp_sap_id 
  LEFT JOIN hr_quarter_floor ON hr_quarters.floor_id = hr_quarter_floor.floor_id 
WHERE 
  hr_quarters.colony_id = ? AND hr_quarters.buildng_id = ? ORDER BY
  hr_quarters.floor_id ASC`


    const [rows] = await db.query(sql, [colonyID, BuildingId])

    return NextResponse.json(rows)
  } catch (error) {
    console.log(error)

    return NextResponse.json({ error: error.message })
  }
}

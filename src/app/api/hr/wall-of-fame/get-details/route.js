import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json(); // ✅ request is now defined
    const { wallid } = reqBody;

    const db = await createConnection();
    const [eventTitle] = await db.query(`SELECT event_title FROM hr_wall_of_fame WHERE wallid = ${wallid} AND is_active = 1`)
    // const [eventDetails] = await db.query(`SELECT * FROM hr_wall_of_fame_details WHERE wallid = ${wallid} `)
    const [eventDetails] = await db.query(`SELECT 
    d.wall_details_id,
    d.wallid,
    d.first_heading,
    d.award_type,
    d.employee_id,
    e.emp_sap_id,
    LOWER(CONCAT(e.prefix, ' ', e.firstname, ' ', e.lastname)) AS full_name,
    e.department,
    LOWER(e.job_title) AS job_title,
    e.profile_picture,
    d.last_heading,
    d.uploded_img
FROM 
    hr_wall_of_fame_details d
LEFT JOIN 
    hr_employees e ON d.employee_id = e.emp_sap_id
WHERE 
    d.wallid = ${wallid}
ORDER BY 
    d.wall_details_id ASC`)
    const [empDetails] = await db.query(`SELECT id, prefix, firstname, lastname, employee_Id, emp_sap_id, role_type, email, business_unit, department, job_title, is_active FROM hr_employees`)
    return NextResponse.json(
      {
      success: true,
      status: 200,
      eventTitle: eventTitle, // Return first row if exists
      eventDetails: eventDetails,
      empDetails:empDetails
    }); // rows is an array
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}


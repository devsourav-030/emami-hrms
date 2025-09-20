import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()
    const { userID } = reqBody

    //console.log(reqBody);
    const db = await createConnection()

    const sql = `SELECT 
    emp.*,
    COALESCE(lh.function_head_sap_id, 0) AS function_head,
    COALESCE(lh.department_head_sap_id, 0) AS department_head,
    COALESCE(lh.section_head_sap_id, 0) AS section_head,
    CONCAT(fh.prefix, ' ', fh.firstname, ' ', fh.lastname) AS function_head_name,
    CONCAT(dh.prefix, ' ', dh.firstname, ' ', dh.lastname) AS department_head_name,
    CASE 
        WHEN COALESCE(lh.section_head_sap_id, 0) > 0 
            THEN CONCAT(sh.prefix, ' ', sh.firstname, ' ', sh.lastname)
        ELSE ''
    END AS section_head_name
FROM hr_employees emp
LEFT JOIN hr_business_unit bu 
    ON emp.business_unit_id = bu.bid
LEFT JOIN hr_locationwise_fuc_dept_sec_head lh 
    ON emp.business_unit_id = lh.business_unit_id 
    AND emp.function_id = lh.function_id 
    AND emp.department_id = lh.department_id 
    AND emp.section_id = lh.section_id
LEFT JOIN hr_employees fh 
    ON lh.function_head_sap_id = fh.emp_sap_id
LEFT JOIN hr_employees dh 
    ON lh.department_head_sap_id = dh.emp_sap_id
LEFT JOIN hr_employees sh 
    ON lh.section_head_sap_id = sh.emp_sap_id
WHERE emp.is_active > 0 
  AND emp.emp_sap_id = ?;
`

    const [rows] = await db.query(sql, [userID])

    return NextResponse.json(rows)
  } catch (error) {
    //console.log(error);
    return NextResponse.json({ error: error.message })
  }
}

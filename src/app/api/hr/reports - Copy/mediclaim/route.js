import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const reqBody = await req.json()
  const { fromDate, toDate } = reqBody



  try {
    const db = await createConnection()

    const sql = `SELECT 
    hr_medical_reimbursement.*,
    hr_employees.prefix,
    hr_employees.firstname,
    hr_employees.lastname,
    hr_employees.department,
    hr_employees.job_title,
    hr_approval_status.status_name,
    hr_approval_status.icon_class,
    CASE 
        WHEN hr_medical_reimbursement.patient_relation_id = 0 OR hr_medical_reimbursement.patient_relation_id IS NULL 
        THEN 'Self' 
        ELSE hr_family.name 
    END AS relation_name,
    CASE 
        WHEN hr_medical_reimbursement.patient_relation_id = 0 OR hr_medical_reimbursement.patient_relation_id IS NULL
        THEN CONCAT(hr_employees.prefix, ' ', hr_employees.firstname, ' ', hr_employees.lastname) 
        ELSE hr_family_member.family_name 
    END AS family_name
FROM hr_medical_reimbursement 
LEFT JOIN hr_employees ON hr_medical_reimbursement.employee_id = hr_employees.emp_sap_id
LEFT JOIN hr_family_member ON hr_medical_reimbursement.patient_relation_id = hr_family_member.fid
LEFT JOIN hr_family ON hr_family_member.family_id = hr_family.id
LEFT JOIN hr_approval_status ON hr_medical_reimbursement.status = hr_approval_status.sid
WHERE date(hr_medical_reimbursement.created_time) BETWEEN date('${fromDate}') AND date('${toDate}') 
ORDER BY hr_medical_reimbursement.mid DESC`

             
    const [rows] = await db.query(sql)

    return NextResponse.json(rows)
  } catch (error) {
    console.log(error)

    return NextResponse.json({ error: error.message })
  }
}

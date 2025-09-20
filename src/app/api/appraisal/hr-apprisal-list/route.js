import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()
    const { business_unit, department, financial_year } = reqBody
    const db = await createConnection()

    let sql = `SELECT hr_appraisal.*, hr_employees.prefix, hr_employees.firstname, hr_employees.lastname, hr_employees.department, hr_employees.job_title FROM hr_appraisal LEFT JOIN hr_employees ON hr_appraisal.employee_id = hr_employees.emp_sap_id WHERE hr_appraisal.financial_year = '${financial_year}' AND hr_employees.pms_elegible='1' `

    if (business_unit > 0) {
      sql += ` AND hr_employees.business_unit_id = '${business_unit}'`
    }

    if (department > 0) {
      sql += ` AND hr_employees.department_id = '${department}'`
    }

    //console.log(sql)

    const [rows] = await db.query(sql)

    return NextResponse.json(rows)
  } catch (error) {
    console.error('Error while fatching data:', error)

    return NextResponse.json({
      message: error.code,
      success: false,
      status: error.errno,
      error: error.message
    })
  }
}

import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()

    const { userBusinessUnitId, userID } = reqBody

    const db = await createConnection()

    const [FYY] = await db.query(`SELECT financial_year FROM hr_appraisal_configarations ORDER BY financial_year ASC`)

    const [Bunits] = await db.query(
      `SELECT bid,bunit_name FROM hr_business_unit WHERE bid='${userBusinessUnitId}' ORDER BY bid ASC`
    )

    const [Employees] = await db.query(
      `SELECT DISTINCT(department_id) FROM hr_employees WHERE two_apprisal_approver = '${userID}' AND hr_employees.pms_elegible='1'`
    )

    const departmentIds = Employees.map(emp => emp.department_id)
    let Departments = []

    if (departmentIds.length > 0) {
      const placeholders = departmentIds.map(() => '?').join(',')

      const [Depts] = await db.query(
        `SELECT * FROM hr_departments WHERE parent_id = '0' AND id IN (${placeholders})`,
        departmentIds
      )

      Departments = Depts
    }

    return NextResponse.json({
      success: true,
      status: 200,
      FYY: FYY, // Return first row if exists
      Bunits: Bunits,
      Departments: Departments,
      Employees: Employees
    })
  } catch (error) {
    //console.log(error);
    return NextResponse.json({ error: error.message })
  }
}

import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()

    const { business_unit, department_id, financial_year, userID } = reqBody
    const db = await createConnection()

    const [current] = await db.query(`SELECT financial_year FROM hr_appraisal WHERE is_current=1`)
    const CurrentFY = current[0].financial_year

    const [startYearStr, endYearStr] = CurrentFY.split('-')

    const startYear = parseInt(startYearStr, 10)
    const endYear = parseInt(endYearStr, 10)

    const oneBackFY = `${startYear - 1}-${endYear - 1}`
    const twoBackFY = `${startYear - 2}-${endYear - 2}`
    const threeBackFY = `${startYear - 3}-${endYear - 3}`

    let employeeQuery = `SELECT  
        IFNULL(hr_appraisal.totalAppraiserScore,0) AS totalAppraiserScore, 
        hr_employees.emp_sap_id, 
        hr_employees.employee_Id, 
        hr_employees.sbu,
        CONCAT(hr_employees.prefix, ' ', hr_employees.firstname, ' ', hr_employees.lastname) AS employee_name, 
        hr_employees.qualification, 
        hr_employees.job_title, 
        hr_employees.grade, 
        hr_employees.joining_date, 
        hr_employees.date_of_birth, 
        hr_employees.payroll_area, 
        hr_employees.employee_grpoup , 
        hr_departments.deptname, 
        hr_departments.deptname AS section , 
        hr_appraisal_section_d.salaryCorrection, 
        hr_appraisal_section_d.upgradation, 
        hr_appraisal_section_d.preference, 
		hr_function_list.funname, 
        -- Approver details
        CONCAT(appr.prefix, ' ', appr.firstname, ' ', appr.lastname) AS two_apprisal_approver_user_name,
        appr_dept.deptname AS apprisar_department 
From	hr_employees 
        LEFT JOIN hr_appraisal ON hr_appraisal.employee_id = hr_employees.emp_sap_id And hr_appraisal.financial_year = '${financial_year}'
        LEFT JOIN hr_departments ON hr_employees.department_id = hr_departments.id 
        LEFT JOIN hr_function_list ON hr_employees.function_id = hr_function_list.id 
        LEFT JOIN hr_appraisal_section_d ON hr_appraisal.apid = hr_appraisal_section_d.apid 

        -- Approver join
        LEFT JOIN hr_employees AS appr ON hr_appraisal.two_apprisal_approver = appr.emp_sap_id
        LEFT JOIN hr_departments AS appr_dept ON appr.department_id = appr_dept.id

      WHERE 
        hr_employees.is_active=1 AND hr_employees.one_apprisal_approver>0 AND hr_employees.pms_elegible='1' AND hr_employees.one_apprisal_approver='${userID}' AND Ifnull(hr_appraisal.financial_year,'${financial_year}') = '${financial_year}'`

    if (business_unit > 0) {
      employeeQuery += ` AND hr_employees.business_unit_id = '${business_unit}'`
    }

    if (department_id > 0) {
      employeeQuery += ` AND hr_employees.department_id = '${department_id}'`
    }

    const [rows] = await db.query(employeeQuery)

    // Fetch ratings for the last 3 years
    const ratingsQuery = `
      SELECT emp_sap_id, financial_year, rating
      FROM hr_employee_appraisal_approver_rating
      WHERE financial_year IN (?, ?, ?)
    `

    const [ratingsRows] = await db.query(ratingsQuery, [oneBackFY, twoBackFY, threeBackFY])

    // Build a lookup map for ratings
    const ratingsMap = {}

    for (const row of ratingsRows) {
      const key = `${row.emp_sap_id}_${row.financial_year}`

      ratingsMap[key] = row.rating
    }

    // Merge ratings into employee data
    const enrichedRows = rows.map(emp => {
      return {
        ...emp,
        [`rating_1`]: ratingsMap[`${emp.emp_sap_id}_${oneBackFY}`] || 0,
        [`rating_2`]: ratingsMap[`${emp.emp_sap_id}_${twoBackFY}`] || 0,
        [`rating_3`]: ratingsMap[`${emp.emp_sap_id}_${threeBackFY}`] || 0,
        [`LFY1`]: oneBackFY,
        [`LFY2`]: twoBackFY,
        [`LFY3`]: threeBackFY,
        [`CFY`]: CurrentFY
      }
    })

    return NextResponse.json({
      success: true,
      ReportData: enrichedRows,
      oneBackFY: oneBackFY,
      twoBackFY: twoBackFY,
      threeBackFY: threeBackFY,
      CurrentFY: CurrentFY
    })
  } catch (error) {
    console.error('Error while processing appraisal data:', error)

    return NextResponse.json({
      message: error.code,
      success: false,
      status: error.errno,
      error: error.message
    })
  }
}

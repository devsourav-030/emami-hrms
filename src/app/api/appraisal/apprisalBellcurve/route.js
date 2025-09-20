import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()
    const { userId, userBusinessUnitId, department, financial_year } = reqBody
    const db = await createConnection()

    // Get all employees where the user is an approver
    const employeeQuery = `
      SELECT e.emp_sap_id, e.department_id, e.grade 
      FROM hr_employees e 
      WHERE e.one_apprisal_approver=? 
      AND e.business_unit_id=? 
      AND e.department_id=? 
      AND e.is_active > 0
      AND e.pms_elegible='1' 
    `

    const [ApprisalUsers] = await db.query(employeeQuery, [userId, userBusinessUnitId, department])

    if (ApprisalUsers.length === 0) {
      return NextResponse.json({
        success: true,
        message: 'No appraisal users found',
        apprisalData: {
          departments: [],
          total_data: {
            total_apprisal_users: 0,
            total_rating5: 0,
            total_rating4: 0,
            total_rating3: 0,
            total_rating2: 0,
            total_rating1: 0
          }
        }
      })
    }

    // Get department names
    const departmentIds = [...new Set(ApprisalUsers.map(user => user.department_id))]

    const departmentQuery = `
      SELECT id, deptname 
      FROM hr_departments 
      WHERE id IN (?)
    `

    const [departments] = await db.query(departmentQuery, [departmentIds])

    // Get appraisal ratings for all employees
    const employeeIds = ApprisalUsers.map(user => user.emp_sap_id)

    const appraisalQuery = `
      SELECT a.employee_id, a.totalAppraiserScore 
      FROM hr_appraisal a
      WHERE a.employee_id IN (?)
      AND a.financial_year = ?
    `

    const [appraisals] = await db.query(appraisalQuery, [employeeIds, financial_year])

    // Create a map of employee_id to their rating
    const employeeRatings = {}

    appraisals.forEach(appraisal => {
      employeeRatings[appraisal.employee_id] = Math.floor(appraisal.totalAppraiserScore) // Assuming rating is integer
    })

    // Process data by department
    const departmentData = departments.map(dept => {
      // Filter users in this department
      const deptUsers = ApprisalUsers.filter(user => user.department_id === dept.id)

      // Separate into officer and non-officer
      const officerUsers = deptUsers.filter(user => ['M1', 'M2', 'M3', 'M4', 'M5', 'M6'].includes(user.grade))

      const nonOfficerUsers = deptUsers.filter(user => ['JS', 'S1', 'S2', 'S3', 'S4', 'S5'].includes(user.grade))

      // Count ratings for officers
      const officerRatings = { rating5: 0, rating4: 0, rating3: 0, rating2: 0, rating1: 0 }

      officerUsers.forEach(user => {
        const rating = employeeRatings[user.emp_sap_id]

        if (rating === 5) officerRatings.rating5++
        else if (rating === 4) officerRatings.rating4++
        else if (rating === 3) officerRatings.rating3++
        else if (rating === 2) officerRatings.rating2++
        else if (rating === 1) officerRatings.rating1++
      })

      // Count ratings for non-officers
      const nonOfficerRatings = { rating5: 0, rating4: 0, rating3: 0, rating2: 0, rating1: 0 }

      nonOfficerUsers.forEach(user => {
        const rating = employeeRatings[user.emp_sap_id]

        if (rating === 5) nonOfficerRatings.rating5++
        else if (rating === 4) nonOfficerRatings.rating4++
        else if (rating === 3) nonOfficerRatings.rating3++
        else if (rating === 2) nonOfficerRatings.rating2++
        else if (rating === 1) nonOfficerRatings.rating1++
      })

      return {
        id: dept.id,
        deptname: dept.deptname,
        apprisal_users_officer: officerRatings,
        apprisal_users_nonofficer: nonOfficerRatings,
        toal_apprisal_users: deptUsers.length,
        officer_no: officerUsers.length,
        non_officer_no: nonOfficerUsers.length
      }
    })

    // Calculate totals across all departments
    let totalRating5 = 0,
      totalRating4 = 0,
      totalRating3 = 0,
      totalRating2 = 0,
      totalRating1 = 0

    departmentData.forEach(dept => {
      totalRating5 += dept.apprisal_users_officer.rating5 + dept.apprisal_users_nonofficer.rating5
      totalRating4 += dept.apprisal_users_officer.rating4 + dept.apprisal_users_nonofficer.rating4
      totalRating3 += dept.apprisal_users_officer.rating3 + dept.apprisal_users_nonofficer.rating3
      totalRating2 += dept.apprisal_users_officer.rating2 + dept.apprisal_users_nonofficer.rating2
      totalRating1 += dept.apprisal_users_officer.rating1 + dept.apprisal_users_nonofficer.rating1
    })

    const responseData = {
      apprisal_user_count: ApprisalUsers.length,
      apprisalData: {
        departments: departmentData,
        total_data: {
          total_apprisal_users: ApprisalUsers.length,
          total_rating5: totalRating5,
          total_rating4: totalRating4,
          total_rating3: totalRating3,
          total_rating2: totalRating2,
          total_rating1: totalRating1
        }
      }
    }

    return NextResponse.json({
      success: true,
      ...responseData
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

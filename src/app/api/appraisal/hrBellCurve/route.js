import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const db = await createConnection()

    const employeeQuery = `
      SELECT e.emp_sap_id, e.business_unit_id, e.grade 
      FROM hr_employees e 
      WHERE e.is_active > 0
      AND e.pms_elegible='1'
        AND e.one_apprisal_approver > 0
        AND e.two_apprisal_approver > 0 AND e.grade!=""`

    const [ApprisalUsers] = await db.query(employeeQuery)

    if (ApprisalUsers.length === 0) {
      return NextResponse.json({
        success: true,
        message: 'No appraisal users found',
        apprisalData: {
          businessUnits: [],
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

    // Get business unit names
    const businessUnitIds = [...new Set(ApprisalUsers.map(user => user.business_unit_id))]

    const businessUnitQuery = `
      SELECT bid, bunit_name 
      FROM hr_business_unit 
      WHERE bid IN (?)
    `

    const [businessUnits] = await db.query(businessUnitQuery, [businessUnitIds])

    // Get appraisal ratings for all employees
    const employeeIds = ApprisalUsers.map(user => user.emp_sap_id)

    const appraisalQuery = `
      SELECT a.employee_id, a.totalReviewerScore 
      FROM hr_appraisal a
      WHERE a.employee_id IN (?)
        AND a.is_current = 1
    `

    const [appraisals] = await db.query(appraisalQuery, [employeeIds])

    // Create a map of employee_id to their rating
    const employeeRatings = {}

    appraisals.forEach(appraisal => {
      employeeRatings[appraisal.employee_id] = Math.floor(appraisal.totalReviewerScore)
    })

    // Process data by business unit
    const businessUnitData = businessUnits.map(bunit => {
      const bunitUsers = ApprisalUsers.filter(user => user.business_unit_id === bunit.bid)

      // Separate into officer and non-officer
      const officerGrades = ['M1', 'M2', 'M3', 'M4', 'M5', 'M6']
      const nonOfficerGrades = ['JS', 'S1', 'S2', 'S3', 'S4', 'S5']

      const officerUsers = bunitUsers.filter(user => officerGrades.includes(user.grade))
      const nonOfficerUsers = bunitUsers.filter(user => nonOfficerGrades.includes(user.grade))

      // Count ratings for officers
      const officerRatings = { rating5: 0, rating4: 0, rating3: 0, rating2: 0, rating1: 0 }

      officerUsers.forEach(user => {
        const rating = employeeRatings[user.emp_sap_id] || 0

        if (rating === 5) officerRatings.rating5++
        else if (rating === 4) officerRatings.rating4++
        else if (rating === 3) officerRatings.rating3++
        else if (rating === 2) officerRatings.rating2++
        else if (rating === 1) officerRatings.rating1++
      })

      // Count ratings for non-officers
      const nonOfficerRatings = { rating5: 0, rating4: 0, rating3: 0, rating2: 0, rating1: 0 }

      nonOfficerUsers.forEach(user => {
        const rating = employeeRatings[user.emp_sap_id] || 0

        if (rating === 5) nonOfficerRatings.rating5++
        else if (rating === 4) nonOfficerRatings.rating4++
        else if (rating === 3) nonOfficerRatings.rating3++
        else if (rating === 2) nonOfficerRatings.rating2++
        else if (rating === 1) nonOfficerRatings.rating1++
      })

      return {
        id: bunit.bid,
        bunit_name: bunit.bunit_name,
        apprisal_users_officer: officerRatings,
        apprisal_users_nonofficer: nonOfficerRatings,
        total_apprisal_users: bunitUsers.length,
        officer_no: officerUsers.length,
        non_officer_no: nonOfficerUsers.length
      }
    })

    // Calculate totals across all business units
    const totals = businessUnitData.reduce(
      (acc, bunit) => {
        acc.totalRating5 += bunit.apprisal_users_officer.rating5 + bunit.apprisal_users_nonofficer.rating5
        acc.totalRating4 += bunit.apprisal_users_officer.rating4 + bunit.apprisal_users_nonofficer.rating4
        acc.totalRating3 += bunit.apprisal_users_officer.rating3 + bunit.apprisal_users_nonofficer.rating3
        acc.totalRating2 += bunit.apprisal_users_officer.rating2 + bunit.apprisal_users_nonofficer.rating2
        acc.totalRating1 += bunit.apprisal_users_officer.rating1 + bunit.apprisal_users_nonofficer.rating1

        return acc
      },
      {
        totalRating5: 0,
        totalRating4: 0,
        totalRating3: 0,
        totalRating2: 0,
        totalRating1: 0
      }
    )

    const responseData = {
      apprisal_user_count: ApprisalUsers.length,
      apprisalData: {
        businessUnits: businessUnitData,
        total_data: {
          total_apprisal_users: ApprisalUsers.length,
          total_rating5: totals.totalRating5,
          total_rating4: totals.totalRating4,
          total_rating3: totals.totalRating3,
          total_rating2: totals.totalRating2,
          total_rating1: totals.totalRating1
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
  } finally {
  }
}

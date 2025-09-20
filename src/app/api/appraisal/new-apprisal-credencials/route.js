import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()
    const { userID } = reqBody
    const db = await createConnection()
    let [sectionA] = ''

    const [currentApprisal] = await db.query(
      `SELECT * FROM hr_appraisal_configarations WHERE is_current=1 ORDER BY aprconid DESC LIMIT 1`
    )

    if (currentApprisal.length < 1) {
      return NextResponse.json({
        message: 'No Active Apprisal Found',
        success: false,
        status: 400
      })
    }

    const [emplyeeDetails] = await db.query(
      `SELECT 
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
    END AS section_head_name,
    CONCAT(oa.prefix, ' ', oa.firstname, ' ', oa.lastname) AS one_apprisal_approver_name,
    CONCAT(ta.prefix, ' ', ta.firstname, ' ', ta.lastname) AS two_apprisal_approver_name
FROM 
    hr_employees emp
LEFT JOIN 
    hr_business_unit bu ON emp.business_unit_id = bu.bid
LEFT JOIN 
    hr_locationwise_fuc_dept_sec_head lh 
    ON emp.business_unit_id = lh.business_unit_id 
    AND emp.function_id = lh.function_id 
    AND emp.department_id = lh.department_id 
    AND emp.section_id = lh.section_id
LEFT JOIN 
    hr_employees fh ON lh.function_head_sap_id = fh.emp_sap_id
LEFT JOIN 
    hr_employees dh ON lh.department_head_sap_id = dh.emp_sap_id
LEFT JOIN 
    hr_employees sh ON lh.section_head_sap_id = sh.emp_sap_id
LEFT JOIN 
    hr_employees oa ON emp.one_apprisal_approver = oa.emp_sap_id
LEFT JOIN 
    hr_employees ta ON emp.two_apprisal_approver = ta.emp_sap_id
WHERE 
    emp.is_active > 0 
    AND emp.pms_elegible='1'
    AND emp.emp_sap_id = ?`,
      [userID]
    )

    const CurrentFY = currentApprisal[0].financial_year
    const [startYearStr, endYearStr] = CurrentFY.split('-')
    const startYear = parseInt(startYearStr, 10)
    const endYear = parseInt(endYearStr, 10)
    const oneBackFY = `${startYear - 1}-${(endYear - 1).toString()}` // '2023-24'
    const twoBackFY = `${startYear - 2}-${(endYear - 2).toString()}` // '2022-23'
    const threeBackFY = `${startYear - 3}-${(endYear - 3).toString()}` // '2021-22'
    const nextFY = `${startYear + 1}-${(endYear + 1).toString()}` // '2024-25'

    const [rettings] = await db.query(`SELECT * FROM hr_appraisal_ratings where is_active=1`)

    const [lastYearPerfomance] = await db.query(
      `SELECT * FROM hr_employee_appraisal_approver_rating WHERE emp_sap_id = ${userID} AND financial_year IN ( '${oneBackFY}','${twoBackFY}','${threeBackFY}' )`
    )

    const [lastKRA] = await db.query(
      `SELECT hr_appraisal_section_c.* FROM hr_appraisal_section_c LEFT JOIN hr_appraisal 
       ON hr_appraisal_section_c.apid = hr_appraisal.apid WHERE hr_appraisal.financial_year='${oneBackFY}' AND hr_appraisal.employee_id=${userID}`
    )

    /***
     *
     * GET the draft data
     */
    let currentDraftID = 0
    let DraftsectionA = []
    let DraftsectionBOne = []
    let DraftsectionBTImp = []
    let DraftsectionBTStr = []
    let DraftsectionC = []
    let DraftsectionD = []
    const [currentDraftData] = await db.query(`SELECT * FROM hr_appraisal_draft WHERE employee_id=${userID}`)

    if (currentDraftData.length > 0) {
      currentDraftID = currentDraftData[0].apid
      ;[DraftsectionA] = await db.query(`SELECT * FROM hr_appraisal_section_a_draft WHERE apid=? order BY secaid`, [
        currentDraftID
      ])
      ;[DraftsectionBOne] = await db.query(
        `SELECT * FROM hr_appraisal_section_b_one_draft WHERE apid=? order By boneid`,
        [currentDraftID]
      )
      ;[DraftsectionBTImp] = await db.query(
        `SELECT * FROM hr_appraisal_section_b_two_improvements_draft WHERE apid=?`,
        [currentDraftID]
      )
      ;[DraftsectionBTStr] = await db.query(`SELECT * FROM hr_appraisal_section_b_two_strengths_draft WHERE apid=?`, [
        currentDraftID
      ])
      ;[DraftsectionC] = await db.query(`SELECT * FROM hr_appraisal_section_c_draft WHERE apid=? order By secid`, [
        currentDraftID
      ])
      ;[DraftsectionD] = await db.query(`SELECT * FROM hr_appraisal_section_d_draft WHERE apid=?`, [currentDraftID])
    }

    return NextResponse.json({
      success: true,
      status: 200,
      emplyeeDetails: emplyeeDetails, // Return first row if exists
      currentApprisal: currentApprisal,
      rettings: rettings,
      lastYearPerfomance: lastYearPerfomance,
      oneBackFY: oneBackFY,
      twoBackFY: twoBackFY,
      threeBackFY: threeBackFY,
      nextFY: nextFY,
      lastKRA: lastKRA,
      DraftsectionA: DraftsectionA.length > 0 ? DraftsectionA : [],
      DraftsectionBOne: DraftsectionBOne.length > 0 ? DraftsectionBOne : [],
      DraftsectionBTImp: DraftsectionBTImp.length > 0 ? DraftsectionBTImp : [],
      DraftsectionBTStr: DraftsectionBTStr.length > 0 ? DraftsectionBTStr : [],
      DraftsectionC: DraftsectionC.length > 0 ? DraftsectionC : [],
      DraftsectionD: DraftsectionD.length > 0 ? DraftsectionD : [],
      currentDraftID: currentDraftID
    })
  } catch (error) {
    //console.log(error);
    return NextResponse.json({ error: error.message })
  }
}

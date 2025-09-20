import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()

    const {
      aprconid,
      employee_id,
      function_head,
      department_head,
      sectionA,
      sectionB1,
      sectionB2,
      sectionC,
      appraisalPermissions,
      apid,
      approval_id,
      approval_leavel,
      remarks,
      finalSubmission,
      newtotalReviewerScore,
      newtotalAppraiserScore
    } = reqBody

    const db = await createConnection()

    let totalAppraiserScore = newtotalAppraiserScore == 0 ? 0 : Math.round(newtotalAppraiserScore)
    let totalReviewerScore = newtotalReviewerScore == 0 ? 0 : Math.round(newtotalReviewerScore)

    // DELETE ALL DATA FROM TABLES
    await db.query(`DELETE FROM hr_appraisal_section_a WHERE apid = ?`, [apid])
    await db.query(`DELETE FROM hr_appraisal_section_b_one WHERE apid = ?`, [apid])
    await db.query(`DELETE FROM hr_appraisal_section_b_two_improvements WHERE apid = ?`, [apid])
    await db.query(`DELETE FROM hr_appraisal_section_b_two_strengths WHERE apid = ?`, [apid])
    await db.query(`DELETE FROM hr_appraisal_section_c WHERE apid = ?`, [apid])
    await db.query(`DELETE FROM hr_appraisal_section_d WHERE apid = ?`, [apid])

    // update the reviewer remarks
    await db.query(
      `UPDATE hr_appraisal SET reviewerRemarks = '${remarks.reviewerRemarks}',totalAppraiserScore='${totalAppraiserScore}',totalReviewerScore='${totalReviewerScore}' WHERE apid = '${apid}'`
    )

    // resave All the DAta
    if (sectionA && sectionA.length > 0) {
      for (let i = 0; i < sectionA.length; i++) {
        const td = sectionA[i]

        const secTionASql = `INSERT INTO hr_appraisal_section_a (apid, kra, goals, status, benchmark, weightage, appraiserRating, reviewerRating,appraiserScore,reviewerScore) VALUES (?, ?, ?, ?, ?, ?, ?,?,?,?)`

        const secTionAValues = [
          apid,
          td.kra,
          td.goals,
          td.status,
          td.benchmark,
          td.weightage,
          td.appraiserRating,
          td.reviewerRating,
          td.appraiserScore,
          td.reviewerScore
        ]

        const [secTionARow] = await db.query(secTionASql, secTionAValues)
      }
    }

    // Insert secB1
    if (sectionB1 && sectionB1.length > 0) {
      for (let i = 0; i < sectionB1.length; i++) {
        const LB = sectionB1[i]

        const secB1Sql = `INSERT INTO hr_appraisal_section_b_one 
          (apid, contribution, appraiserComment)
          VALUES (?, ?, ?)`

        const secB1Values = [apid, LB.contribution, LB.appraiserComment]

        const [secB1Row] = await db.query(secB1Sql, secB1Values)
      }
    }

    // Check if sectionB2 exists
    if (sectionB2) {
      // Insert strengths if available
      if (sectionB2.strengths && sectionB2.strengths.length > 0) {
        for (let i = 0; i < sectionB2.strengths.length; i++) {
          const strength = sectionB2.strengths[i]

          const strengthsSql = `INSERT INTO hr_appraisal_section_b_two_strengths 
      (apid, strength, description)
      VALUES (?, ?, ?)`

          const strengthsValues = [
            // strengthid from the API data
            apid, // assuming apid is your apid
            strength.strength,
            strength.description
          ]

          const [strengthRow] = await db.query(strengthsSql, strengthsValues)
        }
      }

      // Insert improvements if available
      if (sectionB2.improvements && sectionB2.improvements.length > 0) {
        for (let i = 0; i < sectionB2.improvements.length; i++) {
          const improvement = sectionB2.improvements[i]

          const improvementsSql = `INSERT INTO hr_appraisal_section_b_two_improvements (apid, improvement, action)  VALUES (?, ?, ?)`

          const improvementsValues = [
            apid, // using apid as apid
            improvement.improvement,
            improvement.action
          ]

          const [improvementRow] = await db.query(improvementsSql, improvementsValues)
        }
      }
    }

    // Insert secC
    if (sectionC && sectionC.length > 0) {
      for (let i = 0; i < sectionC.length; i++) {
        const MC = sectionC[i]
        const secCSql = `INSERT INTO hr_appraisal_section_c (apid, kra, goals, weightage, reference) VALUES (?, ?,?,?,?)`
        const secCValues = [apid, MC.kra, MC.goals, MC.weightage, MC.reference]

        await db.query(secCSql, secCValues)
      }
    }

    if (appraisalPermissions) {
      const secDSql = `INSERT INTO hr_appraisal_section_d (apid, salaryCorrection, upgradation, preference, justification)
            VALUES (?, ?,?,?,?)`

      const secDValues = [
        apid,
        appraisalPermissions.salaryCorrection,
        appraisalPermissions.upgradation,
        appraisalPermissions.preference,
        appraisalPermissions.justification
      ]

      const [secDRow] = await db.query(secDSql, secDValues)
    }

    //update the approvar
    await db.query(
      `UPDATE hr_appraisal_approver_list SET approval = 'Y',is_approved='2',user_comment='OK' WHERE aid = '${approval_id}'`
    )

    await db.query(
      `UPDATE hr_appraisal_approver_list SET is_approved = '1' WHERE apprisal_id = '${apid}' AND  approval_leavel=${parseInt(approval_leavel) + 1}`
    )

    if (approval_leavel == '1' && finalSubmission == 'Y') {
      await db.query(`UPDATE hr_appraisal SET apprisar_open = 'N' WHERE apid = '${apid}'`)
    } else if (approval_leavel == '2' && finalSubmission == 'Y') {
      await db.query(`UPDATE hr_appraisal SET apprisar_open = 'N',reviewer_open='N' WHERE apid = '${apid}'`)
    } else if (approval_leavel == '2' && finalSubmission == 'N') {
      await db.query(`UPDATE hr_appraisal SET apprisar_open = 'N' WHERE apid = '${apid}'`)
    }

    //check if all approvals are done
    const sqlCheck = `SELECT COUNT(aid) as totalData FROM hr_appraisal_approver_list WHERE apprisal_id=? AND is_approved != '2'`
    const valuesCheck = [apid]
    const check = await db.query(sqlCheck, valuesCheck)
    const totalData = check[0][0].totalData

    if (totalData == 0) {
      const sqlUpdate = `UPDATE hr_appraisal SET status = ? WHERE apid = ?`
      const valuesUpdate = [4, apid]

      await db.query(sqlUpdate, valuesUpdate)
    }

    const response = NextResponse.json({
      message: 'Update successful',
      success: true,
      status: 200
    })

    return response
  } catch (error) {
    console.log('Error while login user.', error)

    return NextResponse.json({ error: error.message })
  }
}

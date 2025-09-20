import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const modifiedby = 0

  try {
    const reqBody = await req.json()
    let lastDraftID = 0

    const {
      aprconid,
      employee_id,
      one_apprisal_approver,
      two_apprisal_approver,
      sectionA,
      sectionB1,
      sectionB2,
      sectionC,
      appraisalPermissions,
      currentDraftID,
    } = reqBody

    const db = await createConnection()

    /*** check existing draft */
    const [existingDraft] = await db.query(
      `SELECT apid FROM hr_appraisal_draft
         WHERE employee_id = ? `,
      [employee_id]
    )

    if (existingDraft && existingDraft.length > 0) {
      // Update existing draft
      lastDraftID = existingDraft[0].apid

      // Update main draft record
      await db.query(
        `UPDATE hr_appraisal_draft
           SET is_latest = '0'  WHERE apid = ?`,
        [employee_id, lastDraftID]
      )

      // Delete existing related records to replace them
      /*  await db.query(`DELETE FROM hr_appraisal_section_a_draft WHERE apid = ?`, [lastMID])
      await db.query(`DELETE FROM hr_appraisal_section_b_one_draft WHERE apid = ?`, [lastMID])
      await db.query(`DELETE FROM hr_appraisal_section_b_two_strengths_draft WHERE apid = ?`, [lastMID])
      await db.query(`DELETE FROM hr_appraisal_section_b_two_improvements_draft WHERE apid = ?`, [lastMID])
      await db.query(`DELETE FROM hr_appraisal_section_c_draft WHERE apid = ?`, [lastMID])
      await db.query(`DELETE FROM hr_appraisal_section_d_draft WHERE apid = ?`, [lastMID]) */
    }

    const sql = `INSERT INTO hr_appraisal_draft
      (employee_id,is_latest) VALUES (?, ?)`

    const values = [employee_id, 1]

    const [userRow] = await db.query(sql, values)
    const lastMID = userRow.insertId

    if (lastMID > 0) {
      // Insert Travel Details
      if (sectionA && sectionA.length > 0) {
        for (let i = 0; i < sectionA.length; i++) {
          const td = sectionA[i]

          const secTionASql = `INSERT INTO hr_appraisal_section_a_draft (apid, kra, goals, status, benchmark, weightage, appraiserRating, reviewerRating) VALUES (?, ?, ?, ?, ?, ?, ?,?)`

          const secTionAValues = [
            lastMID,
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

          const secB1Sql = `INSERT INTO hr_appraisal_section_b_one_draft
            (apid, contribution, appraiserComment)
            VALUES (?, ?, ?)`

          const secB1Values = [lastMID, LB.contribution, LB.appraiserComment]

          const [secB1Row] = await db.query(secB1Sql, secB1Values)
        }
      }

      // Check if sectionB2 exists
      if (sectionB2) {
        // Insert strengths if available
        if (sectionB2.strengths && sectionB2.strengths.length > 0) {
          for (let i = 0; i < sectionB2.strengths.length; i++) {
            const strength = sectionB2.strengths[i]

            const strengthsSql = `INSERT INTO hr_appraisal_section_b_two_strengths_draft
        (apid, strength, description)
        VALUES (?, ?, ?)`

            const strengthsValues = [
              // strengthid from the API data
              lastMID, // assuming lastMID is your apid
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

            const improvementsSql = `INSERT INTO hr_appraisal_section_b_two_improvements_draft (apid, improvement, action)  VALUES (?, ?, ?)`

            const improvementsValues = [
              lastMID, // using lastMID as apid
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
          const secCSql = `INSERT INTO hr_appraisal_section_c_draft (apid, kra, goals, weightage, reference) VALUES (?, ?,?,?,?)`
          const secCValues = [lastMID, MC.kra, MC.goals, MC.weightage, MC.reference]

          await db.query(secCSql, secCValues)
        }
      }

      if (appraisalPermissions) {
        const secDSql = `INSERT INTO hr_appraisal_section_d_draft (apid, salaryCorrection, upgradation, preference, justification)
              VALUES (?, ?,?,?,?)`

        const secDValues = [
          lastMID,
          appraisalPermissions.salaryCorrection,
          appraisalPermissions.upgradation,
          appraisalPermissions.preference,
          appraisalPermissions.justification
        ]

        const [secDRow] = await db.query(secDSql, secDValues)
      }
    }

    if (userRow.affectedRows > 0) {
      if (currentDraftID > 0) {
        await db.query(`DELETE FROM hr_appraisal_section_a_draft WHERE apid = ?`, [lastDraftID])
        await db.query(`DELETE FROM hr_appraisal_section_b_one_draft WHERE apid = ?`, [lastDraftID])
        await db.query(`DELETE FROM hr_appraisal_section_b_two_strengths_draft WHERE apid = ?`, [lastDraftID])
        await db.query(`DELETE FROM hr_appraisal_section_b_two_improvements_draft WHERE apid = ?`, [lastDraftID])
        await db.query(`DELETE FROM hr_appraisal_section_c_draft WHERE apid = ?`, [lastDraftID])
        await db.query(`DELETE FROM hr_appraisal_section_d_draft WHERE apid = ?`, [lastDraftID])
      }

      return NextResponse.json({
        message: 'Request successfully saved',
        success: true,
        status: 200
      })
    } else {
      return NextResponse.json({
        message: 'Unable to save request',
        success: false,
        status: 400
      })
    }
  } catch (error) {
    console.error('Error while saving data:', error)

    return NextResponse.json({
      message: error.code,
      success: false,
      status: error.errno,
      error: error.message
    })
  }
}

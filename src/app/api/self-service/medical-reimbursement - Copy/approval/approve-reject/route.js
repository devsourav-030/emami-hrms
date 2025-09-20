import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()
    const { permission, reason, mid, approval_id } = reqBody
    const db = await createConnection()

    // update hr_medical_reimbursement_approvals
    const sqlUpdate = `UPDATE hr_medical_reimbursement_approvals SET is_approved = ?,user_comment=? WHERE approval_id = ?`
    const valuesUpdate = [permission, reason, approval_id]

    await db.query(sqlUpdate, valuesUpdate)

    // update hr_medical_reimbursement
    if (permission == 3) {
      const sqlUpdate = `UPDATE hr_medical_reimbursement SET status = ? WHERE mid = ?`
      const valuesUpdate = [3, mid]

      await db.query(sqlUpdate, valuesUpdate)
    } else if (permission == 5) {
      const sqlUpdate = `UPDATE hr_medical_reimbursement SET status = ? WHERE mid = ?`
      const valuesUpdate = [5, mid]

      await db.query(sqlUpdate, valuesUpdate)
    } else if (permission == 2) {
      //check if all approvals are done
      const sqlCheck = `SELECT COUNT(approval_id) as totalData FROM hr_medical_reimbursement_approvals WHERE mid = ? AND is_approved != '2'`
      const valuesCheck = [mid]
      const check = await db.query(sqlCheck, valuesCheck)
      const totalData = check[0][0].totalData

      if (totalData == 0) {
        const sqlUpdate = `UPDATE hr_medical_reimbursement SET status = ? WHERE mid = ?`
        const valuesUpdate = [2, mid]

        await db.query(sqlUpdate, valuesUpdate)
      }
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

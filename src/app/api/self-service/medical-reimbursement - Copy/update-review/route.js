import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const modifiedby = 0

  try {
    const reqBody = await req.json()
    const { mid, medical } = reqBody
    const db = await createConnection()

    const sqlUpdate = `UPDATE hr_medical_reimbursement SET status = ? WHERE mid = ?`
    const valuesUpdate = [1, mid]

    await db.query(sqlUpdate, valuesUpdate)

    if (medical && medical.length > 0) {
      for (const file of medical) {
        const fileInsertQuery = `INSERT INTO hr_medical_reimbursement_files (mid, file_name) VALUES (?, ?)`

        await db.query(fileInsertQuery, [mid, file])
      }
    }

    const [userRow] = await db.query(
      `UPDATE hr_medical_reimbursement_approvals SET is_approved = '1' WHERE mid = ? AND is_approved='5'`,
      [mid]
    )

    // Check if data was successfully inserted
    if (userRow.affectedRows > 0) {
      return NextResponse.json({
        message: 'Request successfuly saved',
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

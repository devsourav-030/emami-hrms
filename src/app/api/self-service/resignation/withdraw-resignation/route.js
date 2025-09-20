import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()

    const { reg_id, module_id, userBusinessUnitId } = reqBody

    const db = await createConnection()

    const sql = `UPDATE hr_resignation_register SET status = ? WHERE reg_id = ?`

    const values = [4, reg_id]

    await db.query(sql, values)

    //close all the Foloups
    const sql1 = `UPDATE hr_module_approver_list SET is_approved = ? WHERE mid = ? AND business_unit_id=? AND module_item_id=?`

    const values2 = [4, module_id, userBusinessUnitId, reg_id]

    await db.query(sql1, values2)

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

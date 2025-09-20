import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()

    const { permission, reason, reg_id, approval_id, approval_leavel, business_unit_id, module_id, lastWorkingDay } =
      reqBody

    const db = await createConnection()

    // update hr_module_approver_list
    const sqlUpdate = `UPDATE hr_module_approver_list SET is_approved = '${permission}' WHERE mid='${module_id}' and business_unit_id='${business_unit_id}' and approval_leavel='${approval_leavel}'  and module_item_id='${reg_id}'`

    await db.query(sqlUpdate)

    // update hr_resignation_register
    if (permission == 3) {
      await db.query(
        `UPDATE hr_module_approver_list SET approval = 'R',user_comment='${reason}' WHERE aid = '${approval_id}'`
      )
      const sqlUpdate = `UPDATE hr_resignation_register SET status = ? WHERE reg_id = ?`
      const valuesUpdate = [3, reg_id]

      await db.query(sqlUpdate, valuesUpdate)
    } else if (permission == 5) {
      await db.query(
        `UPDATE hr_module_approver_list SET approval = 'B',user_comment='${reason}' WHERE aid = '${approval_id}'`
      )
      const sqlUpdate = `UPDATE hr_resignation_register SET status = ?, last_working_day=?  WHERE reg_id = ?`
      const valuesUpdate = [5, lastWorkingDay, reg_id]

      await db.query(sqlUpdate, valuesUpdate)
    } else if (permission == 2) {
      const sqlUpdate22 = `UPDATE hr_resignation_register SET last_working_day=? WHERE reg_id = ?`
      const valuesUpdate22 = [lastWorkingDay, reg_id]

      await db.query(sqlUpdate22, valuesUpdate22)

      await db.query(
        `UPDATE hr_module_approver_list SET approval = 'Y',user_comment='${reason}' WHERE aid = '${approval_id}'`
      )

      await db.query(
        `UPDATE hr_module_approver_list SET is_approved = '1' WHERE mid = '${module_id}' AND business_unit_id=${business_unit_id} AND module_item_id = ${reg_id} AND approval_leavel=${parseInt(approval_leavel) + 1}`
      )

      //check if all approvals are done
      const sqlCheck = `SELECT COUNT(aid) as totalData FROM hr_module_approver_list WHERE mid=? AND module_item_id = ? AND is_approved != '2'`
      const valuesCheck = [module_id, reg_id]
      const check = await db.query(sqlCheck, valuesCheck)

      // console.log('check2', totalData)
      const totalData = check[0][0].totalData

      if (totalData == 0) {
        const sqlUpdate = `UPDATE hr_resignation_register SET status = ? WHERE reg_id = ?`
        const valuesUpdate = [2, reg_id]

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

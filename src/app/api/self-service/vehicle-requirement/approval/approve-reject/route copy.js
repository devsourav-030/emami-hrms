import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()

    const {
      permission,
      reason,
      vhrid,
      vehicle_no,
      vehicle_type_id,
      approval_id,
      approval_leavel,
      business_unit_id,
      module_id
    } = reqBody

    const db = await createConnection()

    const sqlUpdate = `UPDATE hr_module_approver_list SET is_approved = '${permission}' WHERE mid='${module_id}' and business_unit_id='${business_unit_id}' and approval_leavel='${approval_leavel}'  and module_item_id='${vhrid}'`

    await db.query(sqlUpdate)

    // update hr_vehicle_requirement
    if (permission == 3) {
      await db.query(
        `UPDATE hr_module_approver_list SET approval = 'R', user_comment='${reason}' WHERE aid = '${approval_id}'`
      )

      const sqlUpdate = `UPDATE hr_vehicle_requirement SET status = ?, vehicle_no=?,vehicle_type_id=? WHERE vhrid = ?`
      const valuesUpdate = [3, vehicle_no, vehicle_type_id, vhrid]

      await db.query(sqlUpdate, valuesUpdate)
    } else if (permission == 5) {
      await db.query(
        `UPDATE hr_module_approver_list SET approval = 'B',user_comment='${reason}' WHERE aid = '${approval_id}'`
      )

      const sqlUpdate = `UPDATE hr_vehicle_requirement SET status = ?,vehicle_no=?,vehicle_type_id=? WHERE vhrid = ?`
      const valuesUpdate = [5, vehicle_no, vehicle_type_id, vhrid]

      await db.query(sqlUpdate, valuesUpdate)
    } else if (permission == 2) {
      const sqlUpdate = `UPDATE hr_vehicle_requirement SET vehicle_no=?,vehicle_type_id=? WHERE vhrid = ?`
      const valuesUpdate = [vehicle_no, vehicle_type_id, vhrid]

      await db.query(sqlUpdate, valuesUpdate)
      await db.query(
        `UPDATE hr_module_approver_list SET approval = 'Y',user_comment='${reason}' WHERE aid = '${approval_id}'`
      )

      await db.query(
        `UPDATE hr_module_approver_list SET is_approved = '1' WHERE mid = '${module_id}' AND business_unit_id=${business_unit_id} AND module_item_id = ${vhrid} AND approval_leavel=${parseInt(approval_leavel) + 1}`
      )

      //check if all approvals are done
      const sqlCheck = `SELECT COUNT(aid) as totalData FROM hr_module_approver_list WHERE mid=? AND module_item_id = ? AND is_approved != '2'`
      const valuesCheck = [module_id, vhrid]
      const check = await db.query(sqlCheck, valuesCheck)
      const totalData = check[0][0].totalData

      if (totalData == 0) {
        const sqlUpdate = `UPDATE hr_vehicle_requirement SET status = ? WHERE vhrid = ?`
        const valuesUpdate = [2, vhrid]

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

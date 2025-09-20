import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()
    const { permission, reason, travell_exp_id, approval_id, approval_leavel, business_unit_id, module_id, advid } = reqBody
    const db = await createConnection()

    const sqlUpdate = `UPDATE hr_module_approver_list SET is_approved = '${permission}' WHERE mid='${module_id}' and business_unit_id='${business_unit_id}' and approval_leavel='${approval_leavel}' and module_item_id='${travell_exp_id}'`

    await db.query(sqlUpdate)

    // update hr_travel_expense_request
    if (permission == 3) {
      await db.query(
        `UPDATE hr_module_approver_list SET approval = 'R',user_comment='${reason}' WHERE aid = '${approval_id}'`
      )

      const sqlUpdate = `UPDATE hr_travel_expense_request SET status = ? WHERE travell_exp_id = ?`
      const valuesUpdate = [3, travell_exp_id]

      await db.query(sqlUpdate, valuesUpdate)
    } else if (permission == 5) {
      await db.query(
        `UPDATE hr_module_approver_list SET approval = 'B',user_comment='${reason}' WHERE aid = '${approval_id}'`
      )

      const sqlUpdate = `UPDATE hr_travel_expense_request SET status = ? WHERE travell_exp_id = ?`
      const valuesUpdate = [5, travell_exp_id]

      await db.query(sqlUpdate, valuesUpdate)
    } else if (permission == 2) {
      await db.query(
        `UPDATE hr_module_approver_list SET approval = 'Y',user_comment='${reason}' WHERE aid = '${approval_id}'`
      )

      await db.query(
        `UPDATE hr_module_approver_list SET is_approved = '1' WHERE mid = '${module_id}' AND business_unit_id=${business_unit_id} AND module_item_id = ${travell_exp_id} AND approval_leavel=${parseInt(approval_leavel) + 1}`
      )

      //check if all approvals are done
      const sqlCheck = `SELECT COUNT(aid) as totalData FROM hr_module_approver_list WHERE mid=? AND module_item_id = ? AND is_approved != '2'`
      const valuesCheck = [module_id, travell_exp_id]
      const check = await db.query(sqlCheck, valuesCheck)
      const totalData = check[0][0].totalData

      if (totalData == 0) {
       
        if(advid>0){
          await db.query(
            `UPDATE hr_advance_requisition SET travell_adjested = 'Y',travell_exp_id='${travell_exp_id}' WHERE advid = '${advid}'`
          )
        }
        const sqlUpdate = `UPDATE hr_travel_expense_request SET status = ?, WHERE travell_exp_id = ?`
        const valuesUpdate = [2, travell_exp_id]

        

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

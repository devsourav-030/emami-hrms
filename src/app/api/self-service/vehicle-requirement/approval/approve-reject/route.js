import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()

    const {
      journy_start_status,
      journy_vehicle_no,
      journy_vehicle_type_id,
      return_journy_status,
      return_vehicle_no,
      return_vehicle_type_id,
      journy_driverPhoneNo,
      return_driverPhoneNo,
      journy_shere_employeeID,
      return_shere_employeeID,
      vhrid,
      permission,
      reason,
      approval_id,
      approval_leavel,
      business_unit_id,
      module_id,
      current_date
    } = reqBody

    const db = await createConnection()

    if (permission == 2) {
      if (journy_start_status == 0) {
        const sqlUpdate = `UPDATE hr_vehicle_requirement SET journy_start_status = ?,journy_vehicle_no=?,journy_vehicle_type_id=?,journy_driverPhoneNo=?,journy_shere_employeeID=?,journy_user_comment=?,journy_approval_date=? WHERE vhrid = ?`

        const valuesUpdate = [
          permission,
          journy_vehicle_no,
          journy_vehicle_type_id,
          journy_driverPhoneNo,
          journy_shere_employeeID,
          reason,
          current_date,
          vhrid
        ]

        await db.query(sqlUpdate, valuesUpdate)
      } else if (journy_start_status > 0 && return_journy_status == 0) {
        const sqlUpdate = `UPDATE hr_vehicle_requirement SET return_journy_status = ?, return_vehicle_no=?,return_vehicle_type_id=?,return_user_comment=?,status = ?,return_approval_date=?,return_driverPhoneNo=?,return_shere_employeeID=? WHERE vhrid = ?`

        const valuesUpdate = [
          permission,
          return_vehicle_no,
          return_vehicle_type_id,
          reason,
          permission,
          current_date,
          return_driverPhoneNo,
          return_shere_employeeID,
          vhrid
        ]

        await db.query(sqlUpdate, valuesUpdate)

        await db.query(
          `UPDATE hr_module_approver_list SET is_approved = '${permission}', approval = 'Y', user_comment='${reason}' WHERE aid = '${approval_id}'`
        )
      }
    } else if (permission == 3) {
      if (journy_start_status == 0) {
        const sqlUpdate = `UPDATE hr_vehicle_requirement SET journy_start_status = ?,return_journy_status=?, journy_vehicle_no=?,journy_vehicle_type_id=?,journy_user_comment=?,status = ?,journy_approval_date=?,return_approval_date=? WHERE vhrid = ?`

        const valuesUpdate = [
          permission,
          permission,
          journy_vehicle_no,
          journy_vehicle_type_id,
          reason,
          permission,
          current_date,
          current_date,
          vhrid
        ]

        await db.query(sqlUpdate, valuesUpdate)
      } else {
        const sqlUpdate = `UPDATE hr_vehicle_requirement SET return_journy_status = ?, return_vehicle_no=?,return_vehicle_type_id=?,return_user_comment=?,status = ?,return_approval_date=? WHERE vhrid = ?`

        const valuesUpdate = [
          permission,
          return_vehicle_no,
          return_vehicle_type_id,
          reason,
          permission,
          current_date,
          vhrid
        ]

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

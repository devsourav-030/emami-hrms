import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()

    const {
      purpose,
      visitor_number,
      journy_date,
      journy_start_on,
      train_number,
      starting_from,
      destination_to,
      return_visitor_number,
      return_journy_date,
      return_journy_start_on,
      return_train_number,
      return_starting_from,
      return_destination_to,
      vhrid,
      userBusinessUnitId,
      module_id
    } = reqBody

    const db = await createConnection()

    const sqlUpdate = `UPDATE hr_vehicle_requirement SET  purpose = ?, 
    visitor_number = ?, 
    journy_date = ?, 
    journy_start_on = ?, 
    train_number = ?, 
    starting_from = ?, 
    destination_to = ?, 
    return_visitor_number = ?, 
    return_journy_date = ?, 
    return_journy_start_on = ?, 
    return_train_number = ?, 
    return_starting_from = ?, 
    return_destination_to = ? ,status = ? WHERE vhrid = ?`

    const valuesUpdate = [
      purpose,
      visitor_number,
      journy_date,
      journy_start_on,
      train_number,
      starting_from,
      destination_to,
      return_visitor_number,
      return_journy_date,
      return_journy_start_on,
      return_train_number,
      return_starting_from,
      return_destination_to,
      1,
      vhrid
    ]

    await db.query(sqlUpdate, valuesUpdate)

    const EPDSQL = `UPDATE hr_module_approver_list SET is_approved = '1' WHERE business_unit_id='${userBusinessUnitId}' AND module_item_id = '${vhrid}' AND is_approved='5' AND mid='${module_id}'`
    const [userRow] = await db.query(EPDSQL)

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

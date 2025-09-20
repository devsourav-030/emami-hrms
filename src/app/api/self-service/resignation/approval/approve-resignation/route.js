import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()
    const { permission, accesser, reason, loginUser, reg_id, employeeCode, accesserType, lastWorkingDay } = reqBody
    const db = await createConnection()

    if (accesserType == 'RU' || accesserType == 'HR') {
      if (permission == '1') {
        // update current row
        const sqlUpdate = `UPDATE hr_resignation_forowarding SET is_approved = ? WHERE reg_id = ? AND access_user = ? AND is_approved = ?`
        const valuesUpdate = [1, reg_id, loginUser, 0]

        await db.query(sqlUpdate, valuesUpdate)

        // insert new row
        const sql = `INSERT INTO hr_resignation_forowarding(reg_id, resignation_by,access_user, is_approved) VALUES (?,?,?,?)`
        const values = [reg_id, employeeCode, accesser, 0]

        await db.query(sql, values)

        //update regisration table
        const sqlUP = `UPDATE hr_resignation_register SET status = ?,last_working_day=? WHERE reg_id = ?`

        const valuesUP = [2, lastWorkingDay, reg_id]

        await db.query(sqlUP, valuesUP)

        // UPDATE STEPER
        if (accesserType == 'RU') {
          const sqlSteper = `UPDATE hr_resignation_register SET ru_approve = ? WHERE reg_id = ?`
          const valuesSteper = [1, reg_id]

          await db.query(sqlSteper, valuesSteper)
        } else if (accesserType == 'HR') {
          const sqlSteper = `UPDATE hr_resignation_register SET hr_approve = ? WHERE reg_id = ?`
          const valuesSteper = [1, reg_id]

          await db.query(sqlSteper, valuesSteper)
        } else if (accesserType == 'CEO') {
          const sqlSteper = `UPDATE hr_resignation_register SET ceo_approve = ? WHERE reg_id = ?`
          const valuesSteper = [1, reg_id]

          await db.query(sqlSteper, valuesSteper)
        }
      } else if (permission == '2') {
        // update current row
        //const sqlUpdate = `UPDATE hr_resignation_forowarding SET is_approved = '2' AND user_comment='${reason}' WHERE reg_id = '${reg_id}' AND access_user = '${loginUser}' AND is_approved = '0'`

        const sqlUpdate = `UPDATE hr_resignation_forowarding SET is_approved = '2', user_comment = '${reason}' WHERE reg_id = '${reg_id}' AND access_user = '${loginUser}' AND is_approved = '0'`

        // const valuesUpdate = [2, reason, reg_id, loginUser, 0]

        await db.query(sqlUpdate)

        //update regisration table
        const sqlUP = `UPDATE hr_resignation_register SET status = ? WHERE reg_id = ?`

        const valuesUP = [3, reg_id]

        await db.query(sqlUP, valuesUP)

        // UPDATE STEPER
        if (accesserType == 'RU') {
          const sqlSteper = `UPDATE hr_resignation_register SET ru_approve = ? WHERE reg_id = ?`
          const valuesSteper = [2, reg_id]

          await db.query(sqlSteper, valuesSteper)
        } else if (accesserType == 'HR') {
          const sqlSteper = `UPDATE hr_resignation_register SET hr_approve = ? WHERE reg_id = ?`
          const valuesSteper = [2, reg_id]

          await db.query(sqlSteper, valuesSteper)
        } else if (accesserType == 'CEO') {
          const sqlSteper = `UPDATE hr_resignation_register SET ceo_approve = ? WHERE reg_id = ?`
          const valuesSteper = [2, reg_id]

          await db.query(sqlSteper, valuesSteper)
        }
      }
    } else {
      if (permission == '1') {
        // update current row
        const sqlUpdate = `UPDATE hr_resignation_forowarding SET is_approved = ? WHERE reg_id = ? AND access_user = ? AND is_approved = ?`
        const valuesUpdate = [1, reg_id, loginUser, 0]

        await db.query(sqlUpdate, valuesUpdate)

        //update regisration table
        const sqlUP = `UPDATE hr_resignation_register SET status = ?,last_working_day=? WHERE reg_id = ?`

        const valuesUP = [1, lastWorkingDay, reg_id]

        await db.query(sqlUP, valuesUP)

        // UPDATE STEPER
        if (accesserType == 'RU') {
          const sqlSteper = `UPDATE hr_resignation_register SET ru_approve = ? WHERE reg_id = ?`
          const valuesSteper = [1, reg_id]

          await db.query(sqlSteper, valuesSteper)
        } else if (accesserType == 'HR') {
          const sqlSteper = `UPDATE hr_resignation_register SET hr_approve = ? WHERE reg_id = ?`
          const valuesSteper = [1, reg_id]

          await db.query(sqlSteper, valuesSteper)
        } else if (accesserType == 'CEO') {
          const sqlSteper = `UPDATE hr_resignation_register SET ceo_approve = ? WHERE reg_id = ?`
          const valuesSteper = [1, reg_id]

          await db.query(sqlSteper, valuesSteper)
        }
      } else if (permission == '2') {
        // update current row
        //const sqlUpdate = `UPDATE hr_resignation_forowarding SET is_approved = '2' AND user_comment='${reason}' WHERE reg_id = '${reg_id}' AND access_user = '${loginUser}' AND is_approved = '0'`

        const sqlUpdate = `UPDATE hr_resignation_forowarding SET is_approved = '2', user_comment = '${reason}' WHERE reg_id = '${reg_id}' AND access_user = '${loginUser}' AND is_approved = '0'`

        // const valuesUpdate = [2, reason, reg_id, loginUser, 0]

        await db.query(sqlUpdate)

        //update regisration table
        const sqlUP = `UPDATE hr_resignation_register SET status = ? WHERE reg_id = ?`

        const valuesUP = [3, reg_id]

        await db.query(sqlUP, valuesUP)

        // UPDATE STEPER
        if (accesserType == 'RU') {
          const sqlSteper = `UPDATE hr_resignation_register SET ru_approve = ? WHERE reg_id = ?`
          const valuesSteper = [3, reg_id]

          await db.query(sqlSteper, valuesSteper)
        } else if (accesserType == 'HR') {
          const sqlSteper = `UPDATE hr_resignation_register SET hr_approve = ? WHERE reg_id = ?`
          const valuesSteper = [3, reg_id]

          await db.query(sqlSteper, valuesSteper)
        } else if (accesserType == 'CEO') {
          const sqlSteper = `UPDATE hr_resignation_register SET ceo_approve = ? WHERE reg_id = ?`
          const valuesSteper = [3, reg_id]

          await db.query(sqlSteper, valuesSteper)
        }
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

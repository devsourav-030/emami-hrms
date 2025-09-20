import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()
    const { opening_id, created_by, accesser, reason, permission, accesserType, loginUser } = reqBody
    const db = await createConnection()

    if (accesserType == 'RU' || accesserType == 'PH' || accesserType == 'BHR') {
      if (permission == '1') {
        // update current row
        const sqlUpdate = `UPDATE hr_job_openings_forowarding SET is_approved = ?, user_comment=? WHERE opening_id = ? AND access_user = ?`
        const valuesUpdate = [1, reason, opening_id, loginUser]

        await db.query(sqlUpdate, valuesUpdate)

        // insert new row
        const sql = `INSERT INTO hr_job_openings_forowarding(opening_id, created_by,access_user, is_approved) VALUES (?,?,?,?)`
        const values = [opening_id, created_by, accesser, 0]

        await db.query(sql, values)

        //update regisration table
        const sqlUP = `UPDATE hr_job_openings SET status = ? WHERE id = ?`

        const valuesUP = [4, opening_id]

        await db.query(sqlUP, valuesUP)

        // UPDATE STEPER
        if (accesserType == 'RU') {
          const sqlSteper = `UPDATE hr_job_openings SET report_user_approve = ? WHERE id = ?`
          const valuesSteper = [1, opening_id]

          await db.query(sqlSteper, valuesSteper)
        } else if (accesserType == 'PH') {
          const sqlSteper = `UPDATE hr_job_openings SET plant_head_approve = ? WHERE id = ?`
          const valuesSteper = [1, opening_id]

          await db.query(sqlSteper, valuesSteper)
        } else if (accesserType == 'BHR') {
          const sqlSteper = `UPDATE hr_job_openings SET branch_hr_approve = ? WHERE id = ?`
          const valuesSteper = [1, opening_id]

          await db.query(sqlSteper, valuesSteper)
        } else if (accesserType == 'HR') {
          const sqlSteper = `UPDATE hr_job_openings SET hr_approve = ? WHERE id = ?`
          const valuesSteper = [1, opening_id]

          await db.query(sqlSteper, valuesSteper)
        }
      } else if (permission == '2') {
        // update current row
        const sqlUpdate = `UPDATE hr_job_openings_forowarding SET is_approved = ?, user_comment=? WHERE opening_id = ? AND access_user = ?`
        const valuesUpdate = [2, reason, opening_id, loginUser]

        await db.query(sqlUpdate, valuesUpdate)

        //update regisration table
        const sqlUP = `UPDATE hr_job_openings SET status = ? WHERE id = ?`

        const valuesUP = [3, opening_id]

        await db.query(sqlUP, valuesUP)

        // UPDATE STEPER
        if (accesserType == 'RU') {
          const sqlSteper = `UPDATE hr_job_openings SET report_user_approve = ? WHERE id = ?`
          const valuesSteper = [2, opening_id]

          await db.query(sqlSteper, valuesSteper)
        } else if (accesserType == 'PH') {
          const sqlSteper = `UPDATE hr_job_openings SET plant_head_approve = ? WHERE id = ?`
          const valuesSteper = [2, opening_id]

          await db.query(sqlSteper, valuesSteper)
        } else if (accesserType == 'BHR') {
          const sqlSteper = `UPDATE hr_job_openings SET branch_hr_approve = ? WHERE id = ?`
          const valuesSteper = [2, opening_id]

          await db.query(sqlSteper, valuesSteper)
        } else if (accesserType == 'HR') {
          const sqlSteper = `UPDATE hr_job_openings SET hr_approve = ? WHERE id = ?`
          const valuesSteper = [2, opening_id]

          await db.query(sqlSteper, valuesSteper)
        }
      }
    } else {
      if (permission == '1') {
        // update current row
        const sqlUpdate = `UPDATE hr_job_openings_forowarding SET is_approved = ?,user_comment=? WHERE opening_id = ? AND access_user = ?`
        const valuesUpdate = [1, reason, opening_id, loginUser]

        await db.query(sqlUpdate, valuesUpdate)

        //update regisration table
        const sqlUP = `UPDATE hr_job_openings SET status = ? WHERE id = ?`

        const valuesUP = [1, opening_id]

        await db.query(sqlUP, valuesUP)

        // UPDATE STEPER
        if (accesserType == 'RU') {
          const sqlSteper = `UPDATE hr_job_openings SET report_user_approve = ? WHERE id = ?`
          const valuesSteper = [1, opening_id]

          await db.query(sqlSteper, valuesSteper)
        } else if (accesserType == 'PH') {
          const sqlSteper = `UPDATE hr_job_openings SET plant_head_approve = ? WHERE id = ?`
          const valuesSteper = [1, opening_id]

          await db.query(sqlSteper, valuesSteper)
        } else if (accesserType == 'BHR') {
          const sqlSteper = `UPDATE hr_job_openings SET branch_hr_approve = ? WHERE id = ?`
          const valuesSteper = [1, opening_id]

          await db.query(sqlSteper, valuesSteper)
        } else if (accesserType == 'HR') {
          const sqlSteper = `UPDATE hr_job_openings SET hr_approve = ? WHERE id = ?`
          const valuesSteper = [1, opening_id]

          await db.query(sqlSteper, valuesSteper)
        }
      } else if (permission == '2') {
        // update current row

        const sqlUpdate = `UPDATE hr_job_openings_forowarding SET is_approved = '2', user_comment = '${reason}' WHERE opening_id = '${opening_id}' AND access_user = '${loginUser}' `

        // const valuesUpdate = [2, reason, opening_id, loginUser, 0]

        await db.query(sqlUpdate)

        //update regisration table
        const sqlUP = `UPDATE hr_job_openings SET status = ? WHERE id = ?`

        const valuesUP = [3, opening_id]

        await db.query(sqlUP, valuesUP)

        // UPDATE STEPER
        if (accesserType == 'RU') {
          const sqlSteper = `UPDATE hr_job_openings SET report_user_approve = ? WHERE id = ?`
          const valuesSteper = [2, opening_id]

          await db.query(sqlSteper, valuesSteper)
        } else if (accesserType == 'PH') {
          const sqlSteper = `UPDATE hr_job_openings SET plant_head_approve = ? WHERE id = ?`
          const valuesSteper = [2, opening_id]

          await db.query(sqlSteper, valuesSteper)
        } else if (accesserType == 'BHR') {
          const sqlSteper = `UPDATE hr_job_openings SET branch_hr_approve = ? WHERE id = ?`
          const valuesSteper = [2, opening_id]

          await db.query(sqlSteper, valuesSteper)
        } else if (accesserType == 'HR') {
          const sqlSteper = `UPDATE hr_job_openings SET hr_approve = ? WHERE id = ?`
          const valuesSteper = [2, opening_id]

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

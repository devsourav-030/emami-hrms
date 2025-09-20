import { NextResponse } from 'next/server'
import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()
    const { employee_id, basic_salary, advance_amount_lock, hr_menu_access , admin_menu_access } = reqBody

    const db = await createConnection()
    
    const sql = `UPDATE hr_employees SET basic_salary = ?, advance_amount_lock = ? , hr_menu_access=?, admin_menu_access=? WHERE emp_sap_id = ?`
    const values = [basic_salary, advance_amount_lock, hr_menu_access, admin_menu_access, employee_id]

    const [userRow] = await db.query(sql, values)

    if (userRow.affectedRows > 0) {
      return NextResponse.json({
        message: 'Request successfully saved',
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
      status: error.errno || 500,
      error: error.message
    })
  }
}

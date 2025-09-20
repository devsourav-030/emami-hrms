import { NextResponse } from 'next/server'
 
import { createConnection } from '@configs/dbConnect'
 
export async function GET() {
  try {
    const db = await createConnection()
    const sql = `SELECT * FROM emp_corp ORDER BY id ASC`
    const [rows] = await db.query(sql)
 
    if (rows.length > 0) {
      
 
      for (const row of rows) {
       
 
        const approvalSql = `UPDATE hr_employees SET date_of_birth=?,one_apprisal_approver=?,two_apprisal_approver=? WHERE emp_sap_id=?`
 
        const [userRow] = await db.query(approvalSql, [
          row.dob,
          row.app,
          row.rev,
          row.emp_sap,
         
        ])
 
      
        
      }
    }
 
    return NextResponse.json(true)
  } catch (error) {
    console.log(error)
 
    return NextResponse.json({ error: error.message })
  }
}
 
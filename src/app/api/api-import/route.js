import { NextResponse } from 'next/server'
 
import { createConnection } from '@configs/dbConnect'
 
export async function GET() {
  //  return NextResponse.json(true)
     const ratingMap = {
  'NA': 0,
  'A': 1,
  'B': 2,
  'C': 3,
  'D': 4,
  'E': 5
};
 
  try {
    const db = await createConnection()
    const sql = `SELECT * FROM  emp_master ORDER BY id ASC`
    const [rows] = await db.query(sql)

 
    if (rows.length > 0) {
      
 
      for (const row of rows) {
       
      
 
      /*   const approvalSql = `UPDATE hr_employees SET one_apprisal_approver=?,two_apprisal_approver=? WHERE emp_sap_id=?`
 
        const [userRow] = await db.query(approvalSql, [
         
          row.app,
          row.rev,
          row.emp_sap,
         
        ])
 */

        await db.query(`UPDATE hr_employees SET 
  sbu = '${row.sbu}',
  qualification = '${row.qualification}',
  joining_date = '${row.joining_date}',
  date_of_birth = '${row.date_of_birth}',
  uan = '${row.uan}',
  esi_no = '${row.esi_no}',
  grade = '${row.grade}',
  email = '${row.email}',
  mobile = '${row.mobile}',
  blood_group = '${row.blood_group}',
  gender = '${row.gender}',
  permanent_address = '${row.permanent_address}',
  tele_no = '${row.tele_no}'
WHERE emp_sap_id = '${row.emp_sap_id}'`)



     /*    await db.query(`INSERT INTO hr_employee_appraisal_approver_rating(financial_year, emp_sap_id, fast_approver, secound_approver, rating) VALUES (?,?,?,?,?)`,
         [
          '2021-22',
          row.emp_sap,
          row.app,
          row.rev,
          ratingMap[row.FY] ?? 0,
         
        ])

        await db.query(`INSERT INTO hr_employee_appraisal_approver_rating(financial_year, emp_sap_id, fast_approver, secound_approver, rating) VALUES (?,?,?,?,?)`,
         [
          '2022-23',
          row.emp_sap,
          row.app,
          row.rev,
          ratingMap[row.FYY] ?? 0,
         
        ])

          await db.query(`INSERT INTO hr_employee_appraisal_approver_rating(financial_year, emp_sap_id, fast_approver, secound_approver, rating) VALUES (?,?,?,?,?)`,
         [
          '2023-24',
          row.emp_sap,
          row.app,
          row.rev,
          ratingMap[row.FYYY] ?? 0,
         
        ])
  */
      
        
      }
    }
 
    return NextResponse.json(true)
  } catch (error) {
    console.log(error)
 
    return NextResponse.json({ error: error.message })
  }
}
 
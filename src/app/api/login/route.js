import { NextResponse } from 'next/server'

import bcryptjs from 'bcryptjs'
import jwt from 'jsonwebtoken'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    //username password
    const reqBody = await req.json()
    const { username, password } = reqBody

    //console.log(reqBody);
    const db = await createConnection()

    const sql = `SELECT hr_employees.*, COALESCE(hr_locationwise_fuc_dept_sec_head.function_head_sap_id, 0) AS function_head, COALESCE(hr_locationwise_fuc_dept_sec_head.department_head_sap_id, 0) AS department_head, COALESCE(hr_locationwise_fuc_dept_sec_head.section_head_sap_id, 0) AS section_head FROM hr_employees LEFT JOIN hr_business_unit ON hr_employees.business_unit_id = hr_business_unit.bid LEFT JOIN hr_locationwise_fuc_dept_sec_head ON hr_employees.business_unit_id = hr_locationwise_fuc_dept_sec_head.business_unit_id AND hr_employees.function_id = hr_locationwise_fuc_dept_sec_head.function_id AND hr_employees.department_id = hr_locationwise_fuc_dept_sec_head.department_id AND hr_employees.section_id = hr_locationwise_fuc_dept_sec_head.section_id WHERE hr_employees.is_active >0 AND hr_employees.emp_sap_id=?`

    const userRow = await db.query(sql, [username])
    const userData = userRow[0]

    if (userData.length > 0) {
      const validPassword = await bcryptjs.compare(password, userData[0].password)

      if (!validPassword) {
        return NextResponse.json({ error: 'Invalid password' }, { status: 400 })
      }

      const tokenData = {
        id: userData[0].id,
        username: userData[0].emp_sap_id,
        userID: userData[0].emp_sap_id,
        userprefix: userData[0].prefix,
        userfirstname: userData[0].firstname,
        userlastname: userData[0].lastname,
        userDepartment: userData[0].department,
        userDepartmentId: userData[0].department_id,
        userJobTitle: userData[0].job_title,
        userJobTitleId: userData[0].job_title_id,
        userProfilePicture: userData[0].profile_picture,
        userBusinessUnit: userData[0].business_unit,
        userBusinessUnitId: userData[0].business_unit_id,
        userRoleId: userData[0].role_type_id,
        userEmail: userData[0].email,
        userMobile: userData[0].mobile,
        is_first_login: userData[0].is_fst_login,
        userHRMenuAccess: userData[0].hr_menu_access,
        userResignDays: userData[0].resignation_days,
        userFunctionHead: userData[0].function_head,
        userDepartmentHead: userData[0].department_head,
        userSectionHead: userData[0].section_head,
        userPresentAddress: userData[0].present_address,
        userPermanentAddress: userData[0].permanent_address,
        userEmployeeID: userData[0].employee_Id,
        userMediclameChecklist: 'MediclameChecklist.pdf',
        userTravelPolicy: 'TravelPolicy.pdf',
        userBasicRate: userData[0].basic_salary,
        userBasicRateAccess: userData[0].advance_amount_lock,
        userGrade: userData[0].grade,
        userPMSEligible: userData[0].pms_elegible
      }

      // Convert the tokenData object to a JSON string
      const tokenDataString = JSON.stringify(tokenData)
      const now = new Date()
      const midnight = new Date()

      midnight.setHours(24, 0, 0, 0) // Set expiration at midnight
      const expiresIn = Math.floor((midnight - now) / 1000)

      //create token
      const token = await jwt.sign(tokenData, process.env.JWT_TOKEN_SECRET, { expiresIn: expiresIn })

      const response = NextResponse.json({
        message: 'Login successful',
        success: true,
        status: 200,
        tokenJwt: token,
        tokenData: tokenDataString
      })

      response.cookies.set('token', token, {
        httpOnly: true,

        //secure: true, // Only use secure cookies in production
        maxAge: expiresIn, // Cookie expires at midnight as calculated
        sameSite: 'strict' // or 'lax' depending on your requirements
      })

      return response
    } else {
      return NextResponse.json({ error: 'User does not exist' }, { status: 400 })
    }
  } catch (error) {
    console.log('Error while login user.', error)

    return NextResponse.json({ error: error.message })
  }
}

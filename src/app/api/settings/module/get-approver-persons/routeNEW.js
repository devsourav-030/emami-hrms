import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()
    const { id } = reqBody // module_id
    const db = await createConnection()

    const sqlApprovalLevel = `
      SELECT hr_module_approval_levels.aid, 
             hr_module_approval_levels.business_unit_id, 
             hr_module_approval_levels.approval_levels, 
             hr_business_unit.bunit_name 
      FROM hr_module_approval_levels 
      LEFT JOIN hr_business_unit 
        ON hr_module_approval_levels.business_unit_id = hr_business_unit.bid 
      WHERE hr_module_approval_levels.module_id = ? 
      ORDER BY hr_module_approval_levels.business_unit_id ASC
    `

    const [approvalLevels] = await db.query(sqlApprovalLevel, [id])

    // Fetch approval access records
    const sqlApprovalAccess = `
      SELECT hr_module_approval_access.business_unit_id, 
       hr_module_approval_access.aid as access_tab_value,
             hr_module_approval_access.module_id, 
             hr_module_approval_access.module_levels, 
             hr_module_approval_access.emp_sap_id, 
             hr_module_approval_access.label_text, 
             hr_module_approval_access.button_text,
             hr_module_approval_access.employee_type 
      FROM hr_module_approval_access 
      WHERE hr_module_approval_access.module_id = ?
    `

    const [approvalAccess] = await db.query(sqlApprovalAccess, [id])

    // Map approval levels and attach corresponding approvalAccess.
    // If none exist for a given business unit, create empty objects based on approval_levels.
    const result = approvalLevels.map(level => {
      const accesses = approvalAccess.filter(access => access.business_unit_id === level.business_unit_id)

      let finalAccess

      if (accesses.length === 0) {
        finalAccess = []

        // Create empty objects for each approval level (1 to approval_levels)
        for (let i = 1; i <= level.approval_levels; i++) {
          finalAccess.push({
            business_unit_id: level.business_unit_id,
            module_id: id,
            module_levels: i,
            emp_sap_id: '',
            label_text: '',
            button_text: '',
            employee_type: '',
            access_tab_value: i + '' + level.aid
          })
        }
      } else {
        finalAccess = accesses
      }

      return {
        ...level,
        approvalAccess: finalAccess
      }
    })

    const sqlEmpType = `
      SELECT employee_type, employee_type_name 
      FROM hr_module_employee_type 
      ORDER BY employee_type ASC
    `

    const [EmpTypeRows] = await db.query(sqlEmpType)

    const sqlModule = `SELECT id, name as module_name FROM hr_module WHERE id = ?`
    const [ModuleRows] = await db.query(sqlModule, [id])

    return NextResponse.json({
      approvalLevels: result,
      EmpTypes: EmpTypeRows,
      ModuleData: ModuleRows
    })
  } catch (error) {
    console.error(error)

    return NextResponse.json({ error: error.message })
  }
}

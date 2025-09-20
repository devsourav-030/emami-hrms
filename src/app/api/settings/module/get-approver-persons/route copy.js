import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()
    const { id } = reqBody // module_id
    const db = await createConnection()

    // Fetch approval level info for each business unit
    const sqlApprovalLevel = `
      SELECT ml.aid, 
             ml.business_unit_id, 
             ml.approval_levels, 
             bu.bunit_name 
      FROM hr_module_approval_levels ml
      LEFT JOIN hr_business_unit bu
        ON ml.business_unit_id = bu.bid 
      WHERE ml.module_id = ? 
      ORDER BY ml.business_unit_id ASC
    `

    const [approvalLevels] = await db.query(sqlApprovalLevel, [id])

    // Fetch all approval access rows
    const sqlApprovalAccess = `
      SELECT 
             business_unit_id, 
             aid AS access_tab_value,
             module_id, 
             module_levels, 
             emp_sap_id,
             label_text, 
             button_text,
             employee_type,
             sparsh_cat_id 
      FROM hr_module_approval_access 
      WHERE module_id = ?
    `

    const [accessRows] = await db.query(sqlApprovalAccess, [id])

    // Group access rows by a unique key
    const grouped = {}

    accessRows.forEach(row => {
      // Create a grouping key
      const key = `${row.business_unit_id}_${row.module_levels}_${row.label_text}_${row.button_text}_${row.employee_type}_${row.module_id}`

      if (!grouped[key]) {
        grouped[key] = {
          business_unit_id: row.business_unit_id,
          module_id: row.module_id,
          module_levels: row.module_levels,
          label_text: row.label_text,
          button_text: row.button_text,
          employee_type: row.employee_type,
          sparsh_cat_id: row.sparsh_cat_id,
          empIds: [],
          access_tab_value: row.access_tab_value
        }
      }

      // Add the employee ID from this row if valid
      if (row.emp_sap_id > 0) {
        grouped[key].empIds.push(row.emp_sap_id)
      }
    })

    // Transform grouped data into an array of approval access objects.
    const finalAccessRecords = Object.values(grouped).map(group => {
      // If employee_type is 5 (Sparsh) and there are employee IDs, build the "sparsh" array.
      if (Number(group.employee_type) === 5 && group.empIds.length > 0) {
        return {
          business_unit_id: group.business_unit_id,
          access_tab_value: group.access_tab_value,
          module_id: group.module_id,
          module_levels: group.module_levels,
          label_text: group.label_text,
          button_text: group.button_text,
          employee_type: group.employee_type,

          // Build "sparsh" array from the employee IDs
          sparsh: group.empIds.map((id, index) => ({
            catid: index + 1, // or any logic to assign category IDs
            emp_sap_id: id
          })),
          emp_sap_id: [] // Clear direct emp_sap_id field
        }
      } else {
        // For other types, simply assign the empIds to emp_sap_id.
        return {
          business_unit_id: group.business_unit_id,
          access_tab_value: group.access_tab_value,
          module_id: group.module_id,
          module_levels: group.module_levels,
          label_text: group.label_text,
          button_text: group.button_text,
          employee_type: group.employee_type,
          sparsh_cat_id: group.sparsh_cat_id,
          emp_sap_id: group.empIds
        }
      }
    })

    // Now, for each approval level (business unit), attach its approval access records.
    // Use Sparsh categories in default records when no access is found.
    // We'll assume SparshCatRows is available from the query below.
    const result = approvalLevels.map(level => {
      // Filter the access records that belong to this business unit
      const accesses = finalAccessRecords.filter(access => access.business_unit_id === level.business_unit_id)
      let finalAccess = accesses

      if (accesses.length === 0) {
        finalAccess = []

        // We'll use SparshCatRows to build the default "sparsh" array.
        // Assume SparshCatRows is already queried later.
        // For each expected approval level, create a default record.
        for (let i = 1; i <= level.approval_levels; i++) {
          finalAccess.push({
            business_unit_id: level.business_unit_id,
            module_id: id,
            module_levels: i,
            emp_sap_id: [], // default empty array
            label_text: 'Forowrding',
            button_text: 'Submit',
            employee_type: '0',

            // Build default "sparsh" array based on SparshCatRows.
            sparsh: SparshCatRows.map(cat => ({
              catid: cat.scatid,
              emp_sap_id: ''
            })),
            access_tab_value: `${i}${level.aid}`
          })
        }
      }

      return {
        ...level,
        approvalAccess: finalAccess
      }
    })

    // Fetch employee type definitions
    const sqlEmpType = `
      SELECT employee_type, employee_type_name 
      FROM hr_module_employee_type 
      ORDER BY employee_type ASC
    `

    const [EmpTypeRows] = await db.query(sqlEmpType)

    // Get Sparsh Categories
    const sqlSparshCat = `SELECT scatid, cat_name FROM hr_sparsh_category ORDER BY scatid ASC`
    const [SparshCatRows] = await db.query(sqlSparshCat)

    // Fetch module info
    const sqlModule = `SELECT id, name as module_name FROM hr_module WHERE id = ?`
    const [ModuleRows] = await db.query(sqlModule, [id])

    return NextResponse.json({
      approvalLevels: result,
      EmpTypes: EmpTypeRows,
      ModuleData: ModuleRows,
      SparshCategoryData: SparshCatRows
    })
  } catch (error) {
    console.error(error)

    return NextResponse.json({ error: error.message })
  }
}

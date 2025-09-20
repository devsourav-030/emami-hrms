import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  let db
  const reqBody = await req.json()
  const { moduleID, formData } = reqBody

  try {
    db = await createConnection()

    if (formData.length > 0) {
      // Delete existing records for the module & business unit (assuming business_unit_id is same for all records in this submission)
      const deleteQuery = `DELETE FROM hr_module_approval_access WHERE module_id = ? AND business_unit_id = ?`

      await db.query(deleteQuery, [moduleID, formData[0].business_unit_id])

      // Loop through the new formData
      for (const item of formData) {
        const {
          business_unit_id,
          module_levels,
          sap_employee_ids, // Expected to be an array for employee types that use it
          label_text,
          button_text,
          employee_type,
          sparsh,
          module_id // Usually the same as moduleID passed from reqBody
        } = item

        if (Number(employee_type) === 2 || Number(employee_type) === 3) {
          // For employee types 2 or 3, insert a record with emp_sap_id set to 0.
          const insertQuery = `
            INSERT INTO hr_module_approval_access 
              (business_unit_id, module_id, module_levels, employee_type, emp_sap_id, label_text, button_text)
            VALUES (?, ?, ?, ?, ?, ?, ?)
          `

          const parameters = [
            business_unit_id,
            moduleID, // or module_id if preferred
            module_levels,
            employee_type,
            0, // forced to 0 for types 2 and 3
            label_text,
            button_text
          ]

          await db.query(insertQuery, parameters)
        } else if (Number(employee_type) === 5) {
          // For employee type 5 (Sparsh), iterate each sparsh object and insert individually.
          if (Array.isArray(sparsh) && sparsh.length > 0) {
            for (const sparshItem of sparsh) {
              const insertQuery = `
                INSERT INTO hr_module_approval_access 
                  (business_unit_id, module_id, module_levels, employee_type, sparsh_cat_id, emp_sap_id, label_text, button_text)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)
              `

              const parameters = [
                business_unit_id,
                moduleID, // or module_id if preferred
                module_levels,
                employee_type,
                sparshItem.scatid, // sparsh category id from the object
                sparshItem.id, // sparsh employee id from the object
                label_text,
                button_text
              ]

              await db.query(insertQuery, parameters)
            }
          } else {
            // Fallback if sparsh array is empty: insert record with empty sparsh values.
            const insertQuery = `
              INSERT INTO hr_module_approval_access 
                (business_unit_id, module_id, module_levels, employee_type, sparsh_cat_id, emp_sap_id, label_text, button_text)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            `

            const parameters = [
              business_unit_id,
              moduleID,
              module_levels,
              employee_type,
              '', // no sparsh_cat_id
              '', // no emp_sap_id
              label_text,
              button_text
            ]

            await db.query(insertQuery, parameters)
          }
        } else {
          // For other employee types
          if (Array.isArray(sap_employee_ids) && sap_employee_ids.length > 0) {
            for (const empId of sap_employee_ids) {
              const insertQuery = `
                INSERT INTO hr_module_approval_access 
                  (business_unit_id, module_id, module_levels, employee_type, emp_sap_id, label_text, button_text)
                VALUES (?, ?, ?, ?, ?, ?, ?)
              `

              const parameters = [
                business_unit_id,
                moduleID,
                module_levels,
                employee_type,
                empId,
                label_text,
                button_text
              ]

              await db.query(insertQuery, parameters)
            }
          } else {
            // Fallback in case sap_employee_ids is not an array or is empty.
            const insertQuery = `
              INSERT INTO hr_module_approval_access 
                (business_unit_id, module_id, module_levels, employee_type, emp_sap_id, label_text, button_text)
              VALUES (?, ?, ?, ?, ?, ?, ?)
            `

            const parameters = [
              business_unit_id,
              moduleID,
              module_levels,
              employee_type,
              sap_employee_ids, // may be undefined/null/single value
              label_text,
              button_text
            ]

            await db.query(insertQuery, parameters)
          }
        }
      }

      return NextResponse.json({ message: 'Data Saved Successfully', success: true }, { status: 200 })
    } else {
      return NextResponse.json({ message: 'No Data To SAVE', success: true }, { status: 200 })
    }
  } catch (error) {
    console.error('Error while processing data:', error)

    return NextResponse.json({ error: 'Failed to process data', message: error.message }, { status: 500 })
  }
}

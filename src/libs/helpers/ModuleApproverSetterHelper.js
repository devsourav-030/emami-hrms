export async function ApproversList(
  db,
  lastMID,
  module_id,
  userBusinessUnitId,
  userFunctionHead,
  userDepartmentHead,
  userSectionHead,
  employee_id,
  sparsh_cat_id
) {
  if (module_id == '17') {
    const [Accesser] = await db.query(
      `SELECT employee_type, emp_sap_id,module_levels,sparsh_cat_id FROM hr_module_approval_access 
           WHERE business_unit_id = ? AND module_id = ? AND sparsh_cat_id = ?
           ORDER BY module_levels ASC`,
      [userBusinessUnitId, module_id, sparsh_cat_id]
    )

    if (Accesser.length > 0) {
      let isFirst = 0

      for (const row of Accesser) {
        const approverUser = row.emp_sap_id
        const employee_type = row.employee_type
        const module_levels = row.module_levels

        if (module_levels > 1) {
          isFirst = 0
        } else {
          isFirst = 1
        }

        if (employee_type == '5') {
          const approvalSql = `INSERT INTO hr_module_approver_list (mid,business_unit_id,module_item_id, employee_id, approval_leavel,approvar_user, is_approved) 
                                   VALUES (?, ?, ?, ?,?,?,?)`

          await db.query(approvalSql, [
            module_id,
            userBusinessUnitId,
            lastMID,
            employee_id,
            module_levels,
            approverUser,
            isFirst
          ])
        }
      }
    }
  } else {
    const [Accesser] = await db.query(
      `SELECT employee_type, emp_sap_id,module_levels,sparsh_cat_id FROM hr_module_approval_access 
       WHERE business_unit_id = ? AND module_id = ? 
       ORDER BY module_levels ASC`,
      [userBusinessUnitId, module_id]
    )

    if (Accesser.length > 0) {
      let isFirst = 0

      for (const row of Accesser) {
        const approverUser = row.emp_sap_id
        const employee_type = row.employee_type
        const module_levels = row.module_levels

        if (module_levels > 1) {
          isFirst = 0
        } else {
          isFirst = 1
        }

        if (employee_type == '1' || employee_type == '4' || employee_type == '6') {
          const approvalSql = `INSERT INTO hr_module_approver_list (mid,business_unit_id,module_item_id, employee_id, approval_leavel,approvar_user, is_approved) 
                           VALUES (?, ?, ?, ?,?,?,?)`

          await db.query(approvalSql, [
            module_id,
            userBusinessUnitId,
            lastMID,
            employee_id,
            module_levels,
            approverUser,
            isFirst
          ])
        } else if (employee_type == '2') {
          const approvalSql = `INSERT INTO hr_module_approver_list (mid,business_unit_id,module_item_id, employee_id, approval_leavel,approvar_user, is_approved) 
                           VALUES (?, ?, ?, ?,?,?,?)`

          await db.query(approvalSql, [
            module_id,
            userBusinessUnitId,
            lastMID,
            employee_id,
            module_levels,
            userDepartmentHead,
            isFirst
          ])
        } else if (employee_type == '3') {
          const approvalSql = `INSERT INTO hr_module_approver_list (mid,business_unit_id,module_item_id, employee_id, approval_leavel,approvar_user, is_approved) 
                           VALUES (?, ?, ?, ?,?,?,?)`

          await db.query(approvalSql, [
            module_id,
            userBusinessUnitId,
            lastMID,
            employee_id,
            module_levels,
            userFunctionHead,
            isFirst
          ])
        }
      }
    }
  }
}

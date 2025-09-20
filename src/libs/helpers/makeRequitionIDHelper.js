// lib/requestId.js
const getModuleCode = moduleId => {
  switch (moduleId) {
    case 15:
      return { moduleCode: 'MC', tableName: 'hr_medical_reimbursement', moduleName: 'Mediclaim', PK: 'mid' }
    case 16:
      return { moduleCode: 'LTA', tableName: 'hr_lta_reimbursement', moduleName: 'LTA', PK: 'ltaid' }
    case 17:
      return { moduleCode: 'SP', tableName: 'hr_sparsh', moduleName: 'Sparsh', PK: 'sid' }
    case 18:
      return { moduleCode: 'VR', tableName: 'hr_vehicle_requirement', moduleName: 'Vehicle Requisition', PK: 'vhrid' }
    case 19:
      return {
        moduleCode: 'TE',
        tableName: 'hr_travel_expense_request',
        moduleName: 'Travelling Expense',
        PK: 'travell_exp_id'
      }
    case 20:
      return { moduleCode: 'QA', tableName: 'hr_quarter_alloatements', moduleName: 'Quarter Application', PK: 'qaid' }
    case 21:
      return { moduleCode: 'ADV', tableName: 'hr_advance_requisition', moduleName: 'Advance', PK: 'advid' }
    case 22:
      return {
        moduleCode: 'RES',
        tableName: 'hr_resignation_register',
        moduleName: 'Resignation (Separation)',
        PK: 'reg_id'
      }
    case 23:
      return { moduleCode: 'QR', tableName: 'hr_quarter_repaire', moduleName: 'Quarter Repair', PK: 'qrid' }
    case 24:
      return { moduleCode: 'CQ', tableName: 'hr_quarter_alter', moduleName: 'Change Quarter', PK: 'qalterid' }
    case 25:
      return { moduleCode: 'JO', tableName: 'hr_job_openings', moduleName: 'Job Openings', PK: 'id' }
    case 26:
      return {
        moduleCode: 'TADV',
        tableName: 'hr_advance_requisition',
        moduleName: 'Travel Advance',
        PK: 'advid'
      }
    default:
      return { moduleCode: '', tableName: '', moduleName: '', PK: '' }
  }
}

export async function makeRequestID(db, lastMID, moduleId, userBusinessUnitId) {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  let ModuleData = getModuleCode(moduleId)
  let bunitName = ''
  let tableName = ModuleData.tableName
  let moduleCode = ModuleData.moduleCode
  let PK = ModuleData.PK

  if (userBusinessUnitId == '1') {
    bunitName = 'COR'
  } else if (userBusinessUnitId == '2') {
    bunitName = 'PL'
  } else if (userBusinessUnitId == '3') {
    bunitName = 'RSO'
  }

  const newREQID = `EMPL-${bunitName}-${moduleCode}-${year}${month}-${lastMID}`

  const updateSql = `
      UPDATE ${tableName}
         SET request_id = ?
       WHERE ${PK} = ?
    `

  await db.query(updateSql, [newREQID, lastMID])

  return newREQID
}

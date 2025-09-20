import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const db = await createConnection()

    const sql = `SELECT 
    hr_appraisal_configarations.*,
    has_status.status_name AS apprisal_status_name,
    has_status.icon_class AS apprisal_status_icon,
    hps_status.status_name AS apprisal_process_status_name,
    hps_status.icon_class AS apprisal_process_status_icon,
    mode.appraisal_name AS mode_name,
    period.appraisal_name AS period_name
FROM 
    hr_appraisal_configarations
LEFT JOIN hr_appraisal_status AS has_status 
    ON hr_appraisal_configarations.apprisal_status = has_status.sid
LEFT JOIN hr_appraisal_status AS hps_status 
    ON hr_appraisal_configarations.apprisal_process_status = hps_status.sid
LEFT JOIN hr_appraisal_mode AS mode 
    ON hr_appraisal_configarations.apprisal_mode = mode.apprisal_mode_id
LEFT JOIN hr_appraisal_mode AS period 
    ON hr_appraisal_configarations.period = period.apprisal_mode_id
ORDER BY 
    hr_appraisal_configarations.aprconid DESC;`

    const [rows] = await db.query(sql)

    return NextResponse.json(rows)
  } catch (error) {
    console.error('Error while fatching data:', error)

    return NextResponse.json({
      message: error.code,
      success: false,
      status: error.errno,
      error: error.message
    })
  }
}

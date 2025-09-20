import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  let db
  const reqBody = await req.json()
  const { moduleID } = reqBody

  try {
    db = await createConnection()

    /*  // Fetch business units
    const [businessUnits] = await db.execute(`
        SELECT bid, bunit_name FROM hr_business_unit
      `)

    const businessIds = businessUnits.map(unit => unit.bid)

    // Fetch approval levels
    const [approvalData] = await db.execute(
      `
        SELECT aid, business_unit_id, approval_levels 
        FROM hr_module_approval_levels 
        WHERE module_id = ?
      `,
      [moduleID]
    )

    let approvalLevels = {}
    let approvalId = {} // Now storing approvalId per business unit

    if (approvalData.length > 0) {
      approvalData.forEach(item => {
        approvalLevels[item.business_unit_id] = item.approval_levels
        approvalId[item.business_unit_id] = item.aid
      })
    } else {
      // Default to approval level 1 if no data found
      businessIds.forEach(bid => {
        approvalLevels[bid] = '1'
        approvalId[bid] = 0 // Default approvalId to 0 if no data exists
      })
    } */

    const SQL = `SELECT bu.bid, bu.bunit_name, mal.approval_levels FROM hr_business_unit AS bu LEFT JOIN hr_module_approval_levels AS mal ON bu.bid = mal.business_unit_id AND mal.module_id = ${moduleID}`
    const [rows] = await db.query(SQL)

    return NextResponse.json(rows)
  } catch (error) {
    console.error('Error while fetching data from database:', error)

    return NextResponse.json({ error: 'Failed to fetch data', message: error.message }, { status: 500 })
  } finally {
    if (db) {
      await db.end()
    }
  }
}

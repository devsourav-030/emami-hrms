import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()
    const { candidateIDS, employee_id } = reqBody

    // Ensure candidateIDS is an array and not empty
    if (!Array.isArray(candidateIDS) || candidateIDS.length === 0) {
      return NextResponse.json({ error: 'No candidate IDs provided' }, { status: 400 })
    }

    const db = await createConnection()

    // Join the array elements to form a comma-separated string for the update query
    const candidateStr = candidateIDS.join(',')

    const updateSql = `UPDATE hr_job_candidates SET is_forrowrded='1' WHERE candidate_id IN(${candidateStr})`
    const [userRow] = await db.query(updateSql)

    if (userRow.affectedRows > 0) {
      // Build bulk insert query for hr_candidate_history.
      // For each candidate, insert: candidate_id, employee_id, job_done, status_code
      // job_done is fixed: "candidate shorlidted and folowrded to DH"
      const historyValues = candidateIDS
        .map(id => `(${id}, '${employee_id}', 'candidate shorlidted and folowrded to DH', 7)`)
        .join(',')

      const historySql = `INSERT INTO hr_candidate_history(candidate_id, employee_id, job_done, status_code) VALUES ${historyValues}`
      const [historyRow] = await db.query(historySql)

      if (historyRow.affectedRows > 0) {
        return NextResponse.json({
          message: 'Request successfully saved and candidate history updated',
          success: true,
          status: 200
        })
      } else {
        // History insert failed. You might want to log or handle this as needed.
        return NextResponse.json({
          message: 'Candidate updated, but failed to update candidate history',
          success: false,
          status: 400
        })
      }
    } else {
      return NextResponse.json({
        message: 'Unable to save request',
        success: false,
        status: 400
      })
    }
  } catch (error) {
    console.log(error)

    return NextResponse.json({ error: error.message })
  }
}

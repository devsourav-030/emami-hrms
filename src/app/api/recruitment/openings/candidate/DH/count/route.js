import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()
    const { id } = reqBody
    const db = await createConnection()

    const [sortlisted] = await db.query(
      `SELECT COUNT(candidate_id) as total FROM hr_job_candidates WHERE job_req_id=${id} AND status= 10 AND is_forrowrded='1' `
    )

    const [hold] = await db.query(
      `SELECT COUNT(candidate_id) as total FROM hr_job_candidates WHERE job_req_id=${id} AND status= 8  AND is_forrowrded='1'`
    )

    const [rejected] = await db.query(
      `SELECT COUNT(candidate_id) as total FROM hr_job_candidates WHERE job_req_id=${id} AND status= 11 AND is_forrowrded='1' `
    )

    const [allCandidate] = await db.query(
      `SELECT COUNT(candidate_id) as total FROM hr_job_candidates WHERE job_req_id=${id} AND is_forrowrded='1'`
    )

    return NextResponse.json({
      success: true,
      sortlisted: sortlisted, // Return first row if exists
      hold: hold,
      rejected: rejected,
      allCandidate: allCandidate
    })
  } catch (error) {
    console.log(error)

    return NextResponse.json({ error: error.message })
  }
}

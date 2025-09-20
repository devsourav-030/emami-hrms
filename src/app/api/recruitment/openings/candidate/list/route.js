import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()
    const { id, type } = reqBody
    const db = await createConnection()
    let sql = ''

    if (type == 'All') {
      sql = `SELECT hr_job_candidates.*,hr_job_openings.id as opening_id, hr_job_openings.vacancyno,hr_job_opening_status.status_name,hr_job_opening_status.icon_class 
      FROM hr_job_candidates 
      LEFT JOIN hr_job_openings ON hr_job_candidates.job_req_id = hr_job_openings.id 
      LEFT JOIN hr_job_opening_status ON hr_job_candidates.status = hr_job_opening_status.sid
      WHERE hr_job_candidates.job_req_id=${id} ORDER BY hr_job_candidates.candidate_id DESC`
    } else if (type == 'Approved') {
      sql = `SELECT hr_job_candidates.*,hr_job_openings.id as opening_id, hr_job_openings.vacancyno,hr_job_opening_status.status_name,hr_job_opening_status.icon_class 
      FROM hr_job_candidates 
      LEFT JOIN hr_job_openings ON hr_job_candidates.job_req_id = hr_job_openings.id 
      LEFT JOIN hr_job_opening_status ON hr_job_candidates.status = hr_job_opening_status.sid
      WHERE hr_job_candidates.job_req_id=${id} AND hr_job_candidates.status='7' ORDER BY hr_job_candidates.candidate_id DESC`
    } else if (type == 'Hold') {
      sql = `SELECT hr_job_candidates.*,hr_job_openings.id as opening_id, hr_job_openings.vacancyno,hr_job_opening_status.status_name,hr_job_opening_status.icon_class 
      FROM hr_job_candidates 
      LEFT JOIN hr_job_openings ON hr_job_candidates.job_req_id = hr_job_openings.id 
      LEFT JOIN hr_job_opening_status ON hr_job_candidates.status = hr_job_opening_status.sid
      WHERE hr_job_candidates.job_req_id=${id} AND hr_job_candidates.status='8' ORDER BY hr_job_candidates.candidate_id DESC`
    } else if (type == 'Rejected') {
      sql = `SELECT hr_job_candidates.*,hr_job_openings.id as opening_id, hr_job_openings.vacancyno,hr_job_opening_status.status_name,hr_job_opening_status.icon_class 
      FROM hr_job_candidates 
      LEFT JOIN hr_job_openings ON hr_job_candidates.job_req_id = hr_job_openings.id 
       LEFT JOIN hr_job_opening_status ON hr_job_candidates.status = hr_job_opening_status.sid
      WHERE hr_job_candidates.job_req_id=${id} AND hr_job_candidates.status='9' ORDER BY hr_job_candidates.candidate_id DESC`
    }

    const [rows] = await db.query(sql)

    return NextResponse.json(rows)
  } catch (error) {
    console.log(error)

    return NextResponse.json({ error: error.message })
  }
}

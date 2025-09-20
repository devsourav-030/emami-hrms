import { NextResponse } from 'next/server'

import dayjs from 'dayjs'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const { jobID, interviewID } = await req.json()
    const db = await createConnection()

    // 1. Fetch interview details from hr_job_interview (with joins)
    const sqlInterview = `SELECT hi.*,
             has.status_name,
             has.icon_class,
             hjo.vacancyno,
             hjo.job_title
      FROM hr_job_interview hi
      LEFT JOIN hr_approval_status has ON hi.interview_status = has.sid
      LEFT JOIN hr_job_openings hjo ON hi.job_req_id = hjo.id
      WHERE hi.interview_id = ?`

    const [interviewRows] = await db.query(sqlInterview, [interviewID])

    if (!interviewRows || interviewRows.length === 0) {
      return NextResponse.json({ success: false, error: 'Interview not found' })
    }

    const interview = interviewRows[0]

    // 2. Fetch schedule rows for this interview from hr_job_interview_shedule
    const sqlSchedule = `
      SELECT * FROM hr_job_interview_shedule
      WHERE interview_id = ?
    `

    const [scheduleRows] = await db.query(sqlSchedule, [interviewID])

    // Decide candidate_id:
    let candidate_id = interview.candidate_id

    if (scheduleRows && scheduleRows.length > 0) {
      candidate_id = scheduleRows[0].candidate_id
    }

    // 3. Fetch employee data for active employees to build interviewer objects
    const [employeeLists] = await db.query(
      `SELECT emp_sap_id,prefix,firstname,firstname FROM hr_employees WHERE is_active = '1'`
    )

    // Build an array of interviewer objects from the schedule rows.
    let interviewers = []

    if (scheduleRows && scheduleRows.length > 0) {
      for (const row of scheduleRows) {
        // Find the employee whose emp_sap_id matches the schedule interviewer field.
        const emp = employeeLists.find(e => Number(e.emp_sap_id) === Number(row.interviewer))

        if (emp) {
          interviewers.push({
            id: emp.emp_sap_id,
            label: `${emp.prefix} ${emp.firstname} ${emp.lastname} (${emp.emp_sap_id})`
          })
        }
      }
    }

    // Wrap the array in an outer array (as specified in your format)
    const interviewersNested = [interviewers]

    // 4. Build the final interviewData object in the desired format.
    const interviewDataObj = {
      candidate_id: candidate_id,
      interview_id: interview.interview_id,
      job_req_id: interview.job_req_id,
      interview_type: interview.interview_type,
      interview_name: interview.interview_name,
      round: interview.round,
      interview_status: interview.interview_status,
      interview_date_time: dayjs(interview.interview_date_time).format('DD-MM-YYYY HH:mm:ss'),
      interviewer: interviewersNested
    }

    // Optional: also fetch candidate data and job openings if needed.
    const [candidateData] = await db.query(`SELECT * FROM hr_job_candidates WHERE job_req_id = ? AND is_forrowrded=1 AND status=10`, [jobID])
    const [jobData] = await db.query(`SELECT id, job_title, vacancyno FROM hr_job_openings WHERE status = '2'`)

    return NextResponse.json({
      success: true,
      InterviewData: [interviewDataObj], // wrapped in an array
      candidateData: candidateData,
      employeeLists: employeeLists,
      jobData: jobData
    })
  } catch (error) {
    console.error(error)

    return NextResponse.json({ error: error.message })
  }
}

import { NextResponse } from 'next/server'
import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()
    const {
      nid,      
      title,
      post_description,
      type,
      isActive,
      branch,
      start_date,
      employee_id,
      end_date,
      noticeFile,
      category_id,
      sub_category_id
    } = reqBody
let parrent_id = 0
    if (category_id && sub_category_id) {
      parrent_id = sub_category_id
    } else if (category_id && !sub_category_id) {
      parrent_id = category_id
    } else if (!category_id && sub_category_id) {
      parrent_id = sub_category_id
    }


    if (!nid) {
      return NextResponse.json({
        message: 'Missing nid',
        success: false,
        status: 400
      })
    }

    const db = await createConnection()

    const sqlUpdate = `
      UPDATE hr_notice_board
      SET
        parrent_id = ?,
        title = ?,
        post_description = ?,
        type = ?, 
        is_active = ?,
        notice_for = ?,
        employee_id = ?,
        start_date = ?,
        end_date = ?
      WHERE nid = ?
    `

    //const formattedNoticeFor = Array.isArray(branch) ? JSON.stringify() : branch

    const valuesUpdate = [
      parrent_id,
      title,
      post_description,
      type || 'P', // default to 'P' if not provided
      isActive,
      branch,
      employee_id,
      start_date,
      end_date,
      nid
    ]

    // console.log('Running SQL:', sqlUpdate)
    // console.log('With values:', valuesUpdate)

    const [userRow] = await db.query(sqlUpdate, valuesUpdate)
    //console.log('Update result:', userRow)

    // Update noticeFile files if provided
    if (noticeFile && noticeFile.length > 0) {
      const deleteQuery = `DELETE FROM hr_notice_board_files WHERE nid = ?`
      await db.query(deleteQuery, [nid])
      // console.log(`Deleted old files for NID: ${nid}`)

      for (const file of noticeFile) {
        const fileInsertQuery = `INSERT INTO hr_notice_board_files (nid, upload_file_name) VALUES (?, ?)`
        await db.query(fileInsertQuery, [nid, file])
        // console.log(`Inserted file: ${file}`)
      }
    } else if (noticeFile && noticeFile.length == 0) {
      const deleteQuery = `DELETE FROM hr_notice_board_files WHERE nid = ?`
      await db.query(deleteQuery, [nid])
      // console.log(`Deleted old files for NID: ${nid}`)
    }

    if (userRow.affectedRows > 0) {
      return NextResponse.json({
        message: 'Request successfully saved',
        success: true,
        status: 200
      })
    } else {
      return NextResponse.json({
        message: 'No changes detected or record not found',
        success: false,
        status: 400
      })
    }
  } catch (error) {
    console.error('Error while saving data:', error)

    return NextResponse.json({
      message: error.code || 'Unknown error',
      success: false,
      status: error.errno || 500,
      error: error.message
    })
  }
}

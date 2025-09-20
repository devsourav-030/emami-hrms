import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const modifiedby = 0

  try {
    const reqBody = await req.json()

    const { knid, title, post_description, is_active, site_url, noticeFile, category_id, sub_category_id } = reqBody

    let parrent_id = 0

    if (category_id && sub_category_id) {
      parrent_id = sub_category_id
    } else if (category_id && !sub_category_id) {
      parrent_id = category_id
    } else if (!category_id && sub_category_id) {
      parrent_id = sub_category_id
    }

    if (!knid) {
      return NextResponse.json({
        message: 'Missing id',
        success: false,
        status: 400
      })
    }

    const db = await createConnection()
    const sqlUpdate = `UPDATE hr_knowledge_centre SET title = ?,parrent_id=?,post_description=?, is_active=?,site_url=? WHERE knid = ?`
    const valuesUpdate = [title, parrent_id, post_description, is_active, site_url, knid]

    const [userRow] = await db.query(sqlUpdate, valuesUpdate)

    if (noticeFile && noticeFile.length > 0) {
      //DROP ALL OLD DATA
      const DEL = `DELETE FROM hr_knowledge_centre_files WHERE knid='${knid}'`

      await db.query(DEL)

      for (const file of noticeFile) {
        const fileInsertQuery = `INSERT INTO hr_knowledge_centre_files (knid,upload_file_name) VALUES (?,?)`

        await db.query(fileInsertQuery, [knid, file])
      }
    }

    // Check if data was successfully inserted
    if (userRow.affectedRows > 0) {
      return NextResponse.json({
        message: 'Request successfuly saved',
        success: true,
        status: 200
      })
    } else {
      return NextResponse.json({
        message: 'Unable to save request',
        success: false,
        status: 400
      })
    }
  } catch (error) {
    console.error('Error while saving data:', error)

    return NextResponse.json({
      message: error.code,
      success: false,
      status: error.errno,
      error: error.message
    })
  }
}

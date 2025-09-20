import { NextResponse } from 'next/server'
import { revalidatePath } from 'next/cache'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()
    const { egid, title, category_image, medical } = reqBody
    const db = await createConnection()
    const sqlUpdate = `UPDATE hr_event_gallery SET title = ?,category_image=? WHERE egid = ?`
    const valuesUpdate = [title, category_image, egid]
    const [userRow] = await db.query(sqlUpdate, valuesUpdate)

    if (medical && medical.length > 0) {
      //DROP ALL OLD DATA
      const DEL = `DELETE FROM hr_event_gallery_image WHERE egid='${egid}'`

      await db.query(DEL)

      for (const file of medical) {
        const fileInsertQuery = `INSERT INTO hr_event_gallery_image (egid,image_name) VALUES (?,?)`

        await db.query(fileInsertQuery, [egid, file])
      }
    }

    // Check if data was successfully inserted
    if (userRow.affectedRows > 0) {
      revalidatePath('/event-gallery')
      revalidatePath('/hr/event-gallery')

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

import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const db = await createConnection()
    const reqBody = await req.json()
    const { id } = reqBody

    //const sql = `SELECT * FROM hr_knowledge_centre WHERE type = 'C' AND parrent_id=? ORDER BY title ASC`
    const sql = `SELECT child.*, parent.title AS parent_title
    FROM hr_knowledge_centre child
    JOIN hr_knowledge_centre parent ON child.parrent_id = parent.knid
    WHERE child.type = 'C' AND child.parrent_id = ?
    ORDER BY child.title ASC`

    const [rows] = await db.query(sql, [id])

    const [categoryData] = await db.query( `SELECT title FROM hr_knowledge_centre WHERE knid = ?`,   [id])

    return NextResponse.json({rows: rows, categoryData: categoryData })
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

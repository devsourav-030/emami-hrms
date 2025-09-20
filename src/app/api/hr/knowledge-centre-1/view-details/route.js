import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const modifiedby = 0

  try {
    const reqBody = await req.json()
    const { id } = reqBody
    const db = await createConnection()

    const sql = `SELECT * FROM hr_knowledge_centre WHERE knid= ?`

    const [rows] = await db.query(sql, [id])

    const [itemFiles] = await db.query('SELECT * FROM hr_knowledge_centre_files WHERE knid=?', [id])

    const [categories] = await db.query(
      `SELECT * FROM hr_knowledge_centre WHERE type='C' AND parrent_id=0 ORDER BY hr_knowledge_centre.title ASC`
    )

    const parent_id = rows[0].parrent_id

    const [itemCat] = await db.query(`SELECT * FROM hr_knowledge_centre WHERE knid=? AND type = 'C' `, [parent_id])

    const cat_parent_id = itemCat[0].parrent_id

    let categoryId = 0
    let subCategory = 0
    let subcategoriesRow = ''

    if (cat_parent_id > 0) {
      subCategory = rows[0].parrent_id
      subcategoriesRow = await db.query(`SELECT * FROM hr_knowledge_centre WHERE parrent_id=? AND type = 'C' `, [
        cat_parent_id
      ])
      categoryId = cat_parent_id
    } else {
      categoryId = rows[0].parrent_id
      subCategory = 0
      subcategoriesRow = []
    }

    const [subcategories] = subcategoriesRow

    return NextResponse.json({
      success: true,
      itemDetails: rows, // Return first row if exists
      itemFiles: itemFiles,
      categories: categories,
      subcategories: subcategories,
      categoryId: categoryId,
      subCategoryId: subCategory
    })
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

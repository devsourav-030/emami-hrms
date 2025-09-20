import { promises as fs } from 'fs'
import path from 'path'
import { createConnection } from '@configs/dbConnect';
import { NextResponse } from 'next/server'

export async function POST(req) {
  try {
    const db = await createConnection();
    const { fileName,type } = await req.json()
   

    const filePath = path.join(process.cwd(), 'uploads/notice-board', fileName)

    try {
      await fs.access(filePath) // Check if file exists
      await fs.unlink(filePath) // Delete file

      if(type=='C'){
        const sql = `UPDATE hr_notice_board SET category_image='' WHERE category_image=?`;
        await db.query(sql, [fileName]);
      }else if(type=='P'){
        const sql = `DELETE FROM hr_notice_board_files WHERE upload_file_name = ?`;
        await db.query(sql, [fileName]);
      }

      return NextResponse.json({ message: 'File deleted successfully' }, { status: 200 })
    } catch (err) {
      return NextResponse.json({ message: 'File not found' }, { status: 404 })
    }
  } catch (error) {
    console.error('Error deleting file:', error)

    return NextResponse.json({ error: 'Error deleting file', error }, { status: 500 })
  }
}

import { promises as fs } from 'fs'
import path from 'path'
import { createConnection } from '@configs/dbConnect';
import { NextResponse } from 'next/server'

export async function POST(req) {
  try {
     const db = await createConnection();
    const { fileName, egid } = await req.json()

    const filePath = path.join(process.cwd(), `uploads/event-gallery/${Number(egid)}`, fileName)

    try {
      await fs.access(filePath) // Check if file exists
      await fs.unlink(filePath) // Delete file
     const sql = `DELETE FROM hr_event_gallery_image WHERE image_name = ?`;
        await db.query(sql, [fileName]);
      return NextResponse.json({ message: 'File deleted successfully' }, { status: 200 })
    } catch (err) {
      return NextResponse.json({ message: 'File not found' }, { status: 200 })
    }
  } catch (error) {
    console.error('Error deleting file:', error)

    return NextResponse.json({ error: 'Error deleting file', error }, { status: 200 })
  }
}

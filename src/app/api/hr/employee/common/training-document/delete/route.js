import { promises as fs } from 'fs';
import path from 'path';
import { NextResponse } from 'next/server';
import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json();
    const { edocid, fileName } = reqBody;
  ;
    const db = await createConnection();
    const sql = `DELETE FROM hr_employee_documents WHERE edocid = ?`;
    const [result] = await db.query(sql, [edocid]);

    if (result.affectedRows === 0) {
      return NextResponse.json({ message: 'No document found with the provided ID' }, { status: 404 });
    }

    const filePath = path.join(process.cwd(), 'public/upload/employee-document-file', fileName);

    try {
      await fs.access(filePath);
      await fs.unlink(filePath);
    } catch (err) {
      console.warn('File not found:', filePath);
    }

    return NextResponse.json({ message: 'Document deleted successfully' }, { status: 200 });

  } catch (error) {
    console.error('Error deleting file:', error);
    return NextResponse.json({ error: 'Error deleting file', details: error.message }, { status: 500 });
  }
}

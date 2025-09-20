import { NextResponse } from 'next/server';
import { join } from 'path';
import { createReadStream, existsSync } from 'fs';
import { stat } from 'fs/promises';

export async function POST(req) {
  //const { searchParams } = new URL(req.url);
  const reqBody = await req.json()
  const { filename, folderName } = reqBody
//   const filename = searchParams.get('filename');
//   const folderName = searchParams.get('folder_name');

  if (!filename || !folderName) {
    return NextResponse.json({ error: 'Missing parameters' }, { status: 400 });
  }

  const filePath = join(process.cwd(), 'public', 'upload', folderName, filename);

  // Check if file exists
  if (!existsSync(filePath)) {
    return NextResponse.json({ error: 'File not found' }, { status: 404 });
  }

  const fileStat = await stat(filePath);

  const headers = new Headers();
  headers.set('Content-Type', 'application/octet-stream');
  headers.set('Content-Disposition', `attachment; filename="${filename}"`);
  headers.set('Content-Length', fileStat.size.toString());

  const stream = createReadStream(filePath);

  return new NextResponse(stream, {
    status: 200,
    headers,
  });
}

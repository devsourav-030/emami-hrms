import { NextResponse } from 'next/server';
import { join } from 'path';
import { createReadStream, existsSync } from 'fs';
import { stat } from 'fs/promises';

export async function POST(req) {
  const { filename, folder_name } = await req.json();

  if (!filename || !folder_name) {
    return NextResponse.json({ error: 'Missing parameters' }, { status: 400 });
  }

  const filePath = join(process.cwd(), 'public', 'upload', folder_name, filename);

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

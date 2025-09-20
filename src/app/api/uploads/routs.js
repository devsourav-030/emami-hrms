import { NextResponse } from 'next/server';
import { join } from 'path';
import fs from 'fs';

export async function GET(request, { params }) {
  const pathArray = params.path; // this will be an array of path segments
  if (!pathArray || pathArray.length === 0) {
    return NextResponse.json({ error: 'No path provided' }, { status: 400 });
  }

  // Build the absolute file path, assuming 'uploads' folder is at the root of your project
  const filePath = join(process.cwd(), 'uploads', ...pathArray);

  try {
    // Check if file exists and is a file
    const stat = await fs.promises.stat(filePath);
    if (!stat.isFile()) {
      return NextResponse.json({ error: 'Not a file' }, { status: 404 });
    }

    // Read file as buffer
    const fileBuffer = await fs.promises.readFile(filePath);

    // Determine Content-Type based on file extension
    const ext = filePath.split('.').pop().toLowerCase();
    let contentType = 'application/octet-stream';
    if (['jpg', 'jpeg'].includes(ext)) contentType = 'image/jpeg';
    else if (ext === 'png') contentType = 'image/png';
    else if (ext === 'gif') contentType = 'image/gif';
    else if (ext === 'webp') contentType = 'image/webp';

    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Content-Length': stat.size.toString(),
        'Cache-Control': 'public, max-age=31536000, immutable', // optional cache
      },
    });
  } catch (error) {
    return NextResponse.json({ error: 'File not found' }, { status: 404 });
  }
}

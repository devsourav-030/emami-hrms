import { promises as fs } from 'fs'
import path from 'path'

import { NextResponse } from 'next/server'

export async function POST(req) {
  try {
    const { fileName } = await req.json()

    console.log('fileName:', fileName)

    const filePath = path.join(process.cwd(), 'public/upload/travellingExpensesFiles', fileName)

    try {
      await fs.access(filePath) // Check if file exists
      await fs.unlink(filePath) // Delete file

      return NextResponse.json({ message: 'File deleted successfully' }, { status: 200 })
    } catch (err) {
      return NextResponse.json({ message: 'File not found' }, { status: 404 })
    }
  } catch (error) {
    console.error('Error deleting file:', error)

    return NextResponse.json({ error: 'Error deleting file', error }, { status: 500 })
  }
}

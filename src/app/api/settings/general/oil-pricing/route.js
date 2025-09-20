import { NextResponse } from 'next/server'
import { revalidateTag } from 'next/cache'
import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    revalidateTag('oil-pricing') // Forces Next.js to fetch fresh data

    const db = await createConnection()
    const sql = `SELECT * FROM hr_mode_of_journy WHERE parrent_id=4 AND is_active=1`
    const [rows] = await db.query(sql)

    return NextResponse.json(rows, { status: 200 })
  } catch (error) {
    console.error('Error while fetching data:', error)
    return NextResponse.json(
      { message: error.code, success: false, status: error.errno, error: error.message },
      { status: 500 }
    )
  }
}

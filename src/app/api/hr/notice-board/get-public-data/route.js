// routes/moduleApprovals.js
import { NextResponse } from 'next/server';
import { revalidateTag } from 'next/cache';
import { createConnection } from '@configs/dbConnect';

export async function POST(req) {
  try {
    const reqBody = await req.json();
    const { categoryID, branchId } = reqBody;

    if (!categoryID || !branchId) {
      return NextResponse.json({
        message: 'Missing categoryID or branchId',
        success: false,
        status: 400
      });
    }

    revalidateTag('notice-board');
    const db = await createConnection();

    const sql = `
      SELECT 
        kc.*,
        emp.prefix,
        emp.firstname,
        emp.lastname,
        emp.department,
        emp.job_title,
        p.title AS category
      FROM hr_notice_board kc
      LEFT JOIN hr_employees emp 
        ON kc.employee_id = emp.emp_sap_id
      LEFT JOIN hr_notice_board p 
        ON kc.parrent_id = p.nid
      WHERE kc.parrent_id = ?
        AND kc.type = 'P'
        AND FIND_IN_SET(?, kc.notice_for) > 0
      ORDER BY kc.nid DESC
    `;

    const [rows] = await db.query(sql, [categoryID, branchId]);

    const nids = rows.map(row => row.nid);
    let filesMap = {};

    if (nids.length > 0) {
      const [fileRows] = await db.query(
        `SELECT nbfid, nid, upload_file_name FROM hr_notice_board_files WHERE nid IN (?)`,
        [nids]
      );

      fileRows.forEach(file => {
        if (!filesMap[file.nid]) {
          filesMap[file.nid] = [];
        }
        filesMap[file.nid].push(file);
      });
    }

    const itemData = rows.map(row => ({
      ...row,
      files: filesMap[row.nid] || []
    }));

    const [categoryData] = await db.query(
      `SELECT title FROM hr_notice_board WHERE nid = ?`,
      [categoryID]
    );

    return NextResponse.json({
      itemData,
      categoryData,
      success: true,
      status: 200
    });

  } catch (error) {
    console.error('Error while fetching data:', error);
    return NextResponse.json({
      message: error.code || 'Unknown error',
      success: false,
      status: error.errno || 500,
      error: error.message
    });
  }
}

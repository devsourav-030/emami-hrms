import { NextResponse } from 'next/server'
import { createConnection } from '@configs/dbConnect'
import fs from 'fs';
import path from 'path';

export async function POST(req) {
  try {
    const reqBody = await req.json()
    const { eventTitle, awardFreq, awardInfo } = reqBody.formattedData
 
    
    if (!eventTitle || !awardFreq || !Array.isArray(awardInfo)) {
      return NextResponse.json({
        message: 'Missing required fields',
        success: false,
        status: 400
      })
    }

    const db = await createConnection()

    // Insert into parent wall_of_fame table (if needed)
    const SQL  =  `UPDATE hr_wall_of_fame SET event_title='${eventTitle}' WHERE wallid='${awardFreq}'`;
    
     const [userRow] = await db.query(SQL)
   

    // Insert each award into details table
  if (awardInfo && awardInfo.length > 0) {
      //DROP OLD DATA
      await db.query(`DELETE FROM hr_wall_of_fame_details WHERE wallid = ?`, [awardFreq])


      // for (let i = 0; i < awardInfo.length; i++) {
      //   const LB = awardInfo[i]

      //   let award_type = "O";
      //   let EmpID = 0;
        
      //   if(LB.rewardType=="E"){
      //       award_type="E"
      //       EmpID=LB.selectedEmployee
      //       AwardDetail= null
      //   } elseIf(LB.rewardType=="O"){
      //       award_type="O"
      //       EmpID=0
      //       AwardDetail= LB.awardDetail
      //   }


      //   const awardInfoSql = `INSERT INTO hr_wall_of_fame_details(wallid, first_heading, award_type, employee_id, last_heading, uploded_img) VALUES (?, ?, ?, ?, ?, ?)`
      //   const awardInfoValues = [awardFreq, LB.awardName, award_type, EmpID, AwardDetail, LB.imgSrc]

      //  await db.query(awardInfoSql, awardInfoValues)
       

      
      // }
       // Insert new award entries
      for (const LB of awardInfo) {
        let award_type = LB.rewardType === "E" ? "E" : "O"
        let EmpID = LB.rewardType === "E" ? LB.selectedEmployee : 0
        let AwardDetail = LB.rewardType === "O" ? LB.awardDetail : null

        const awardInfoSql = `INSERT INTO hr_wall_of_fame_details(wallid, first_heading, award_type, employee_id, last_heading, uploded_img) VALUES (?, ?, ?, ?, ?, ?)`
        const awardInfoValues = [awardFreq, LB.awardName, award_type, EmpID, AwardDetail, LB.imgSrc]

        await db.query(awardInfoSql, awardInfoValues)
      }
    }

    //  if (userRow.affectedRows > 0) {
    //   return NextResponse.json({
    //      message: 'Wall of Fame event and awards saved successfully',
    //     success: true,
    //     status: 200
    //   })
    // }
    if (userRow.affectedRows > 0) {
      // STEP 1: Get the list of uploaded images from DB
      const [rows] = await db.query(`SELECT uploded_img FROM hr_wall_of_fame_details WHERE wallid = ?`, [awardFreq])
      const dbImages = rows.map(row => row.uploded_img).filter(Boolean)

      // STEP 2: Get the list of files from the directory
      const directoryPath = path.join(process.cwd(), 'uploads', 'wall-of-fame', awardFreq)
      
      try {
        const filesInDir = fs.readdirSync(directoryPath)

        for (const file of filesInDir) {
          if (!dbImages.includes(file)) {
            const filePath = path.join(directoryPath, file)
            fs.unlinkSync(filePath)  // delete the file
            console.log(`Deleted extra file: ${file}`)
          }
        }
      } catch (fileError) {
        console.error('Error while cleaning up unused images:', fileError)
      }

      return NextResponse.json({
        message: 'Wall of Fame event and awards saved successfully',
        success: true,
        status: 200
      })
    } 
    else {
      return NextResponse.json({
        message: 'Unable to save request',
        success: false,
        status: 400
      })
    }

  
  } catch (error) {
    console.error('Error while saving wall of fame:', error)
    return NextResponse.json({
      message: error.code || 'Unknown error',
      success: false,
      status: error.errno || 500,
      error: error.message
    })
  }
}
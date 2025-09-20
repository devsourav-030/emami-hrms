import { createConnection } from "@configs/dbConnect";
import { NextResponse } from "next/server";


export async function POST(req) {
  try {
    const reqBody = await req.json();

    // console.log(reqBody)
    const {
      from,
      to,
      total,
      travelDetails,
      miscellaneous,
      conveyance,
      boardingLodging,

    } = reqBody.formData;



    const db = await createConnection();


    const sql = `INSERT INTO hr_travelling ( name,designation,  employee_id, form_date, to_date,  total, reporting_id ,createdby ,hr_reporting_id
        ) VALUES ( ?, ?, ?, ?, ?, ?, ?,? ,?)`;

    const values = [
      reqBody.usefullname, reqBody.userJobTitle, reqBody.useremployeecode, from.split('/').reverse().join('-'), to.split('/').reverse().join('-'), total, reqBody.ReportingSAPEmpId, reqBody.useremployeecode, reqBody.userHrHead
    ];
    const [userRow] = await db.query(sql, values);


    if (userRow.insertId) {


      const sql1 = `INSERT INTO hr_travelling_destination_details (travelDetails_id,name,  employee_id, traveldetails_form, traveldetails_to, journey_date,  mode_class, fare, amount,travelling_file, reporting_id ,createdby
            ) VALUES ?`;

      const TravelDetails = travelDetails.map((e) => [

        userRow.insertId,
        reqBody.usefullname,
        reqBody.useremployeecode,
        e.from,
        e.to,
        e.journeyDate.split('/').reverse().join('-'),
        e.modeClass,
        e.fare,
        e.amount,
        e.travellingfile,
        reqBody.ReportingSAPEmpId,
        reqBody.useremployeecode
      ])


      const [userRow1] = await db.query(sql1, [TravelDetails]);


      if (userRow1.insertId) {

        const sql2 = `INSERT INTO hr_travelling_boarding_lodging (destination_details_id, name,  employee_id, place, duration,  withSupporting,   withoutSupporting,boardinglodging_file, reporting_id ,createdby
                ) VALUES ?`;


        const BoardingLodging = boardingLodging.map((e) => [
          userRow1.insertId,
          reqBody.usefullname,
          reqBody.useremployeecode,
          e.place,
          e.duration,
          e.withSupporting,
          e.withoutSupporting,
          e.boardinglodgingfile,
          reqBody.ReportingSAPEmpId,
          reqBody.useremployeecode
        ]);


        const [userRow2] = await db.query(sql2, [BoardingLodging]);

        if (userRow2.insertId) {

          const sql3 = `INSERT INTO hr_travelling_conveyance (boarding_lodging_id, name,  employee_id, place, expenses,conveyance_file, reporting_id ,createdby
                    ) VALUES  ?`;

          const Conveyance = conveyance.map((e) => [
            userRow2.insertId,
            reqBody.usefullname,
            reqBody.useremployeecode,
            e.place,
            e.expenses,
            e.conveyancefile,
            reqBody.ReportingSAPEmpId,
            reqBody.useremployeecode
          ]);



          const [userRow3] = await db.query(sql3, [Conveyance]);

          if (userRow3.insertId) {


            const sql4 = `INSERT INTO hr_travelling_miscellaneous (conveyance_id, name,  employee_id, miscellaneous,miscellaneous_file,reporting_id ,createdby
                       ) VALUES  ?`;

            const Miscellaneous = miscellaneous.map((e) => [
              userRow3.insertId,
              reqBody.usefullname,
              reqBody.useremployeecode,
              e.miscellaneousamount,
              e.miscellaneousfile,
              reqBody.ReportingSAPEmpId,
              reqBody.useremployeecode
            ]);


            const [userRow4] = await db.query(sql4, [Miscellaneous]);

            if (userRow4) {
              const response = NextResponse.json({
                message: "Save successful",
                success: true,
                status: 200,
              })
              return response;
            } else {
              const response = NextResponse.json({
                message: "data not save",
                success: false,
                status: 400,
              })
              return response;
            }

          }

        }





      }


    }

  } catch (error) {
    console.log("Error while login user.", error);
    return NextResponse.json({
      message: error.code,
      success: false,
      status: error.errno,
      error: error.message
    })
  }
}

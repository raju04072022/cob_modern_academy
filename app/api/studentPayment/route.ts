
import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "../../../lib/mongoose";
import {StudentPayment} from "../../../models/studentPayment";
import { Student } from "@/models/students";


export async function POST(request: NextRequest) {
    const data= await request.json();
    const  {studentId, pay_month, pay_date, due_fees, paid_amount, monthly_fees, received_by}=data;
    if(!studentId||!pay_month||!pay_date||due_fees === undefined || paid_amount === undefined||!monthly_fees||!received_by){
        return NextResponse.json(
        { message: `Missing required fields` },
        { status: 400 }
    );
    }
  try {
    await connectToDatabase();
     const lastPayment= await StudentPayment.findOne().sort({ receipt_no: -1 });
    // if(checkMonth){
    //     return NextResponse.json({message:"Payment for this month has already been added"},{status:409});
    // }
   let nextNumber = String(lastPayment ? Number(lastPayment.receipt_no??0) + 1 : 1);
    nextNumber=String(nextNumber).padStart(5, "0")
    await StudentPayment.create({...data, receipt_no:nextNumber });

    return NextResponse.json(
      {
        message: "Student Payment has been added",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error adding student:", error);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}

export async function DELETE(request:NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const id = searchParams.get("id");
   
    if(!id){
        return NextResponse.json({message:"Id is required!"},{status:400})
    }
    try{
        await connectToDatabase();
        const studentPayment=await StudentPayment.findOne({_id:id});
        if(!studentPayment){
            return NextResponse.json({message:"Payment not found!",},{status:404})
        };
        await StudentPayment.deleteOne({_id:id});
        return NextResponse.json({message:"Payment has been deleted!",},{status:202})
    }
    catch(error){
        console.log(error);
        return NextResponse.json({message:"Failed to delete!"},{status:500})
    }
    
}

export async function PATCH(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const id = searchParams.get("id");

  try {
    await connectToDatabase();

    const data = await request.json();
    const { studentId, pay_month, pay_date, due_fees, paid_amount, received_by } = data;

    if (!studentId || !pay_month || !pay_date || !due_fees || !paid_amount || !received_by) {
      return NextResponse.json(
        { message: "Missing required fields" },
        { status: 400 }
      );
    }

    const [checkStudent, allPayments] = await Promise.all([
      StudentPayment.findById(id),
      StudentPayment.find({}).sort({ pay_date: 1 })
    ]);

    if (!checkStudent) {
      return NextResponse.json({ message: "Payment not found!" }, { status: 404 });
    }

    await StudentPayment.findByIdAndUpdate(id, data);

    if (Number(due_fees) !== Number(checkStudent.due_fees)) {

      const diff = Number(due_fees) - Number(checkStudent.due_fees);

      const nextIndex = allPayments.findIndex(
        pay => pay._id.toString() === checkStudent._id.toString()
      ) + 1;

      if (nextIndex < allPayments.length) {

        const paymentsToBeUpdated = allPayments.slice(nextIndex);

        for (const payment of paymentsToBeUpdated) {
          await StudentPayment.findByIdAndUpdate(
            payment._id,
            { due_fees: Number(payment.due_fees) + diff }
          );
        }
      }
    }

    return NextResponse.json(
      { message: "Student Details has been updated!" },
      { status: 200 }
    );

  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { message: "Internal server error!" },
      { status: 500 }
    );
  }
}


export async function GET(request: NextRequest) {
  try {
    await connectToDatabase();

    // Fetch all payments
    const payments = await StudentPayment.find({}).sort({ receipt_no: -1 });

    // Add student info to each payment
    const paymentsWithStudentInfo = await Promise.all(
      payments.map(async (payment) => {
        if (!payment.studentId) return payment; // skip if no studentId

        const student = await Student.findById(payment.studentId).select(
          "name current_class rollno father_name reg_id student_code"
        );

        return {
          ...payment.toObject(),
          student_name: student?.name || "-",
          student_class: student?.current_class || "-",
          student_roll: student?.rollno || "-",
          father_name:student?.father_name||'',
          reg_id:'',
          student_code:''
        };
      })
    );

    return NextResponse.json(paymentsWithStudentInfo, { status: 200 });
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { message: "Failed to fetch payments!" },
      { status: 500 }
    );
  }
}

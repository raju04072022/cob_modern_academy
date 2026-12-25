
import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "../../../lib/mongoose";
import TeacherPayment from "../../../models/teacherPayment";
import { Teacher } from "@/models/teacher";

export async function POST(request: NextRequest) {
    const data= await request.json();
    const  {teacherId, pay_month, pay_date, due_fees, paid_amount, monthly_fees}=data;
    if(!teacherId||!pay_month||!pay_date||!due_fees||!paid_amount||!monthly_fees){
        return NextResponse.json(
        { message: `Missing required fields` },
        { status: 400 }
    );
    }
  try {
    await connectToDatabase();
    const  lastPayment=await  TeacherPayment.findOne().sort({ receipt_no: -1 }) ;
    let nextNumber = String(lastPayment ? Number(lastPayment.receipt_no??0) + 1 : 1);
    nextNumber=String(nextNumber).padStart(5, "0")
    await TeacherPayment.create({...data, receipt_no:nextNumber });
    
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
        const teacherPayment=await TeacherPayment.findOne({_id:id});
        if(!teacherPayment){
            return NextResponse.json({message:"Payment not found!",},{status:404})
        };
        await TeacherPayment.deleteOne({_id:id});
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

    const {
      teacherId,
      pay_month,
      pay_date,
      due_fees,
      paid_amount,
      monthly_fees,
    } = await request.json();

    if (!teacherId || !pay_month || !pay_date || !due_fees || !paid_amount || !monthly_fees) {
      return NextResponse.json(
        { message: "Missing required fields" },
        { status: 400 }
      );
    }

    const [checkPayment, allPayments] = await Promise.all([
      TeacherPayment.findById(id),
      TeacherPayment.find({ teacherId }).sort({ pay_date: 1 })
    ]);

    if (!checkPayment) {
      return NextResponse.json({ message: "Payment not found!" }, { status: 404 });
    }

    await TeacherPayment.findByIdAndUpdate(id, {
      teacherId,
      pay_month,
      pay_date,
      due_fees,
      paid_amount,
      monthly_fees,
    });

    if (Number(due_fees) !== Number(checkPayment.due_fees)) {

      const diff = Number(due_fees) - Number(checkPayment.due_fees);

      const nextIndex = allPayments.findIndex(
        (pay) => pay._id.toString() === checkPayment._id.toString()
      ) + 1;

      if (nextIndex < allPayments.length) {

        const paymentsToUpdate = allPayments.slice(nextIndex);

        for (const payment of paymentsToUpdate) {
          await TeacherPayment.findByIdAndUpdate(payment._id, {
            due_fees: Number(payment.due_fees) + diff,
          });
        }
      }
    }

    return NextResponse.json(
      { message: "Teacher payment updated successfully!" },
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

    // Fetch all teacher payments
    const payments = await TeacherPayment.find({}).sort({ receipt_no: -1 });

    // Add teacher info to each payment
    const paymentsWithTeacherInfo = await Promise.all(
      payments.map(async (payment) => {
        if (!payment.teacherId) return payment; // skip if no teacherId

        const teacher = await Teacher.findById(payment.teacherId).select(
          "name email phone address"
        );

        return {
          ...payment.toObject(),
          teacher_name: teacher?.name || "-",
          teacher_email: teacher?.email || "-",
          name:teacher?.name||'',
          phone:teacher?.phone||'',
          address:teacher?.address||'',
        };
      })
    );

    return NextResponse.json(paymentsWithTeacherInfo, { status: 200 });
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { message: "Failed to fetch teacher payments!" },
      { status: 500 }
    );
  }
}
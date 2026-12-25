import { connectToDatabase } from "@/lib/mongoose";
import { StudentPayment } from "@/models/studentPayment";
import TeacherPayment from "@/models/teacherPayment";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    await connectToDatabase();
    const month=req.nextUrl.searchParams.get('month');
    const [studentpay,
        teacherPay, ] = await Promise.all([
      StudentPayment.find({pay_month:month},"paid_amount due_fees monthly_fees additional_fees"),
      TeacherPayment.find({pay_month:month}, "paid_amount due_fees monthly_fees"),
    ]);
    const total_student_paid_amount=studentpay.reduce((tot,item)=>tot+ Number(item.paid_amount), 0);
    const total_student_due_amount=studentpay.reduce((tot,item)=>tot+ Number(item.due_fees), 0);
    const total_teacher_paid_amount=teacherPay.reduce((tot,item)=>tot+ Number(item.paid_amount), 0);
    const total_teacher_due_amount=teacherPay.reduce((tot,item)=>tot+ Number(item.due_fees), 0);
    const student_grant_total=studentpay.reduce((tot,item)=>tot+ Number(item.monthly_fees)+Number(item?.additional_fees??0), 0);
    const teacher_grant_total=teacherPay.reduce((tot,item)=>tot+ Number(item.monthly_fees), 0);

    return NextResponse.json(
      {
        total_student_paid_amount,
        total_student_due_amount,
        total_teacher_paid_amount,
        total_teacher_due_amount,
        student_grant_total,
        teacher_grant_total
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("API Error:", error);

    return NextResponse.json(
      { message: "Something went wrong!" },
      { status: 500 }
    );
  }
}
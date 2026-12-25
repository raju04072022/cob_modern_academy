import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "../../../../lib/mongoose";
import { Student } from "../../../../models/students";
import { StudentPayment } from "../../../../models/studentPayment";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/authOptions";

export async function POST(req: NextRequest) {
  try {

    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const user = session.user; // logged-in user

    await connectToDatabase();

    const currentDate = new Date();
    const pay_month = currentDate.toISOString().slice(0, 7);
    const pay_date = currentDate.toISOString().split("T")[0];

    const existingPayments = await StudentPayment.find({ pay_month }).select("studentId");
    const existingStudentIds = existingPayments.map((p) => p.studentId.toString());

    const students = await Student.find({
      _id: { $nin: existingStudentIds },
    });

    const payments = students.map((s) => ({
      studentId: s._id,
      pay_month,
      pay_date,
      due_fees: s.monthly_fees,
      paid_amount: 0,
      monthly_fees: s.monthly_fees,
      received_by: user?.name, // 👈 logged-in user
    }));

    await StudentPayment.insertMany(payments);

    return NextResponse.json({
      message: `✅ ${payments.length} student payments generated for ${pay_month}`,
    });

  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}
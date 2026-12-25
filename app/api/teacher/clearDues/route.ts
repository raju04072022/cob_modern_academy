import { NextRequest, NextResponse } from "next/server";

import { connectToDatabase } from "../../../../lib/mongoose";
import TeacherPayment from "../../../../models/teacherPayment";

export async function PATCH(req: NextRequest) {
  try {
    await connectToDatabase();
    const studentIds: string[] = await req.json();
    const currentDate = new Date();
    const pay_date = currentDate.toISOString().split("T")[0];

    if (!studentIds || studentIds.length === 0) {
      return NextResponse.json(
        { message: "Missing required fields!" },
        { status: 400 }
      );
    }

    // Fetch only the payments that match IDs and have due_fees >= 0
     const payments = await TeacherPayment.find({
      teacherId: { $in: studentIds },
      due_fees: { $gt: 0 },
    });

   
    if (payments.length === 0) {
      return NextResponse.json(
        { message: "No matching payments found or dues are already cleared." },
        { status: 404 }
      );
    }

    // Update dues in parallel
    await Promise.all(
      payments.map((payment) =>
        TeacherPayment.findByIdAndUpdate(payment._id, { due_fees: 0,paid_amount:payment.monthly_fees,pay_date })
      )
    );

    return NextResponse.json({
      message: "Teacher's dues cleared successfully",
      updatedCount: payments.length,
    });
  } catch (error) {
    console.error("Error clearing teacher's dues:", error);
    return NextResponse.json(
      { message: "Failed to clear Teacher's dues" },
      { status: 500 }
    );
  }
}

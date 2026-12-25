import { NextRequest, NextResponse } from "next/server";
import {StudentPayment} from "../../../../models/studentPayment";
import { connectToDatabase } from "../../../../lib/mongoose";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/authOptions";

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
     const payments = await StudentPayment.find({
      studentId: { $in: studentIds },
      due_fees: { $gt: 0 },
    });

    
    if (payments.length === 0) {
      return NextResponse.json(
        { message: "No matching payments found or dues are already cleared." },
        { status: 404 }
      );
    }
     const session = await getServerSession(authOptions);
        
            if (!session) {
              return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
            }
        
            const user = session.user; // logged-in user

    // Update dues in parallel
    await Promise.all(
      payments.map((payment) =>
        StudentPayment.findByIdAndUpdate(payment._id, { due_fees: 0,paid_amount:payment.monthly_fees,pay_date, received_by:user?.name })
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

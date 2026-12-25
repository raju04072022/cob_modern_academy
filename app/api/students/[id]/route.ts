import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "../../../../lib/mongoose";
import {Student} from "../../../../models/students";
import { StudentPayment } from "@/models/studentPayment";
export async function GET(req:NextRequest, context:unknown) {
  try {
    await connectToDatabase();
      const { id } = await (context as { params: { id: string } }).params;
    if (!id) {
      return NextResponse.json({ message: "Missing student ID" }, { status: 400 });
    }
    const student = await Student.findById(id);

    if (!student) {
      return NextResponse.json({ message: "Student not found" }, { status: 404 });
    }
    const payments= await StudentPayment.find({studentId:student._id});
    const dueFees = payments.reduce((tot,item)=>Number(item.due_fees)+tot, 0);

    return NextResponse.json({
      ...student.toObject(),
      dueFees,
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: "Failed to fetch student" }, { status: 500 });
  }
}

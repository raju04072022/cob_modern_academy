// app/api/students/route.ts
import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "../../../lib/mongoose";
import { Student } from "../../../models/students";
import {StudentPayment} from "../../../models/studentPayment";
import { StudentDTO } from "@/types";
import { supabase } from "@/lib/superbase";
const requiredFields:(keyof StudentDTO)[] = [
      "name",
      "rollno",
      "current_class",
      "phone",
      "monthly_fees",
      "registration_fees",
    ];

export async function POST(request: NextRequest) {
  try {
    await connectToDatabase();
    const studentData = await request.json();
    const missingFields = requiredFields.filter((field) => !studentData[field]);
    if (missingFields.length > 0) {
    return NextResponse.json(
        { message: `Missing fields: ${missingFields.join(", ")}` },
        { status: 400 }
    );
    }
    await Student.create(studentData);
    return NextResponse.json(
      {
        message: "Student has been added",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error adding student:", error);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}

export async function GET() {
  try {
    await connectToDatabase();
    const students = await Student.find();
    const payments= await StudentPayment.find().lean();
   const formatted = students.map(student => {
  const selectedPayments = payments
    .filter(item => item.studentId?.toString() === student._id.toString())
    .sort((a, b) =>b.createdAt.getTime() -a.createdAt.getTime());

  const dueFees = selectedPayments.length
    ? selectedPayments[0].due_fees
    : 0;

  return {
    ...student.toObject(),
    dueFees
  };

});

    return NextResponse.json(formatted, { status: 200 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: 'Failed to fetch students' }, { status: 500 });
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
        const student=await Student.findOne({_id:id});
        if(!student){
            return NextResponse.json({message:"Student not found!",},{status:404})
        };
        await StudentPayment.deleteMany({ studentId: student._id });
        await Student.deleteOne({_id:id});
        return NextResponse.json({message:"Student has been deleted!",},{status:202});
       
    }
    catch(error){
        console.log(error);
        return NextResponse.json({message:"Failed to delete!"},{status:500})
    }
    
}

export async function PATCH(request:NextRequest){
    const searchParams=request.nextUrl.searchParams;
    const id=searchParams.get('id');
    try{
            await connectToDatabase();
             const studentData = await request.json();
                const missingFields = requiredFields.filter((field) => !studentData[field]);
                if (missingFields.length > 0) {
                return NextResponse.json(
                    { message: `Missing fields: ${missingFields.join(", ")}` },
                    { status: 400 }
                );
            }
            const checkStudent=await Student.findOne({_id:id});
            if(!checkStudent){
                return NextResponse.json({message:"Student not found!"},{status:404}) 
            }
            
            await Student.findByIdAndUpdate(id,{...studentData});
            return NextResponse.json({message:"Student Details has been updated!"},{status:201})
    }
    catch(error){
        console.log(error);
        return NextResponse.json({message:"Internal server error!"},{status:500})
    }
}

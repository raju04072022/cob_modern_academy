
import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "../../../lib/mongoose";
import {Teacher} from "../../../models/teacher";
import TeacherPayment from "../../../models/teacherPayment";
import { supabase } from "@/lib/superbase";

const getFormData = async (request: NextRequest, formData:FormData) => {
  return {
    name: formData.get("name")?.toString(),
    email: formData.get("email")?.toString(),
    address: formData.get("address")?.toString(),
    phone: formData.get("phone")?.toString(),
    gender: formData.get("gender")?.toString(),
    monthly_salary: formData.get("monthly_salary")?.toString(),
    qualification: formData.get("qualification")?.toString(),
    subject: formData.get("subject")?.toString(),
    remarks: formData.get("remarks")?.toString(),
  };
};

export async function POST(request: NextRequest) {
  try {
    await connectToDatabase();
    // const formData = await request.json();
    const formData = await request.formData();
   const teachersData=await getFormData(request, formData);
    if (!teachersData.name||!teachersData.email||!teachersData.phone||!teachersData.address||!teachersData.monthly_salary) {
    return NextResponse.json(
        { message: 'Missing required fields'},
        { status: 400 }
    );
    }
     const emailMatch = await Teacher.findOne({ email:teachersData?.email });
    if (emailMatch) {
      return NextResponse.json({ message: "Email already exists!" }, { status: 409 });
    }
     const file = formData.get("file") as File;
        let fileUrl='';
        if(file?.name){
          const fileName = `${Date.now()}_${file.name}`;
         const { error } = await supabase.storage
          .from("Cooch Behar Modern Academy") // bucket name
          .upload(fileName, file, {
            cacheControl: "3600",
            upsert: false,
          });
    
          const { data: signed } = await supabase.storage
          .from("Cooch Behar Modern Academy")
          .createSignedUrl(fileName, 60 * 60 * 24 * 365); // 1 year
         fileUrl = signed?.signedUrl||'';
        if (error) throw error;
        }
    

    await Teacher.create({...teachersData, profileImage:fileUrl});

    return NextResponse.json(
      {
        message: "A teacher has been added",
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
    const teachers = await Teacher.find();
    const teacherPayment=await TeacherPayment.find().lean();
    const formatted = teachers.map(teacher => {
       const selectedPayments = teacherPayment
  .filter(item => item.teacherId.equals(teacher._id))
  .sort((a, b) =>b.createdAt.getTime() -a.createdAt.getTime());
   const due_salary = selectedPayments.length
    ? selectedPayments[0].due_fees
    : 0;
      return {
      ...teacher.toObject(),
    due_salary
    }});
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
        const teacher=await Teacher.findOne({_id:id});
        if(!teacher){
            return NextResponse.json({message:"Teacher not found!",},{status:404})
        };
        await TeacherPayment.deleteMany({teacherId:teacher._id});
        await Teacher.deleteOne({_id:id});
        return NextResponse.json({message:"Teacher has been deleted!",},{status:202})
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
            //  const formData = await request.json();
              const formData = await request.formData();
            const teachersData=await getFormData(request, formData);
            if (!teachersData.name||!teachersData.email||!teachersData.phone||!teachersData.address||!teachersData.monthly_salary) {
            return NextResponse.json(
                { message: 'Missing required fields'},
                { status: 400 }
            );
            }
            const checkTeacher=await Teacher.findOne({_id:id});
            if(!checkTeacher){
                return NextResponse.json({message:"Student not found!"},{status:404}) 
            }

                  const file = formData.get("file") as File;
              let fileUrl='';
              if(file?.name){
                const fileName = `${Date.now()}_${file.name}`;
              const { error } = await supabase.storage
                .from("Cooch Behar Modern Academy") // bucket name
                .upload(fileName, file, {
                  cacheControl: "3600",
                  upsert: false,
                });
          
                const { data: signed } = await supabase.storage
                .from("Cooch Behar Modern Academy")
                .createSignedUrl(fileName, 60 * 60 * 24 * 365); // 1 year
              fileUrl = signed?.signedUrl||'';
              if (error) throw error;
              }
    

            await Teacher.findByIdAndUpdate(id,fileUrl?{...teachersData,profileImage:fileUrl,}:teachersData);
            return NextResponse.json({message:"Student Details has been updated!"},{status:201})
    }
    catch(error){
        console.log(error);
        return NextResponse.json({message:"Internal server error!"},{status:500})
    }
}

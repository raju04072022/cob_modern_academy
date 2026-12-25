import { NextRequest, NextResponse } from "next/server";
import { NewStudentRegistration } from "../../../models/newStudentRegistration";
import { connectToDatabase } from "../../../lib/mongoose";
import { Student } from "../../../models/students";


const requiredFields=["name", "phone", "class",'dob'];

export async function POST(req:NextRequest){
   try{
            await connectToDatabase();
            
            const regData=await req.json();               
            if(regData?.type==='SELECT'){
                const students = await Student.find({ current_class:regData?.class });             
                const rollno=students?.length > 0?students?.length+1:1;
                const section='A';
                const data={
                    name:regData?.name,
                    current_class:regData?.class,
                    address:regData?.address,
                    father_name:regData?.father_name,
                    mother_name:regData?.mother_name,
                    gender:regData?.gender,
                    phone:regData?.phone,
                    monthly_fees:4000,
                    registration_fees:10000,
                    dob:regData?.dob,
                    section,
                    rollno
                }
                await Student.create(data);
                await NewStudentRegistration.findByIdAndDelete({_id:regData?._id});

                return NextResponse.json(
                {
                    message: "The candidate has been registered as a student.",
                },
                { status: 201 }
                );

            }
            
            else{
                const missingFields=requiredFields?.filter(fields=>!regData[fields as keyof typeof regData]);
                if(missingFields.length>0){
                    return NextResponse.json({
                        message:`Missing Required fileds ${missingFields.join(' ')}`
                    },
                    {
                        status:400
                    }
                )
                }                            

                    // const file = formData.get("markSheet") as File;
                    // let fileUrl='';
                    // if(file?.name){
                    // const fileName = `${Date.now()}_${file.name}`;
                    // const { error } = await supabase.storage
                    // .from("alamin_model_public") // bucket name
                    // .upload(fileName, file, {
                    //     cacheControl: "3600",
                    //     upsert: false,
                    // });

                    // const { data: signed } = await supabase.storage
                    // .from("alamin_model_public")
                    // .createSignedUrl(fileName, 60 * 60 * 24 * 365); // 1 year
                    // fileUrl = signed?.signedUrl||'';
                    // if (error) throw error;
                    // }
                    await NewStudentRegistration.create(regData);
                    return NextResponse.json({
                        message:"You have applied successfully",
                    },
                {
                    status:201
                })
            }           
   }
   catch(error){
    console.log(error);
     return NextResponse.json({
        message:"Something went wrong!",
    },
    {
        status:500
    })
   }
}

export async function GET() {
    try{
        await connectToDatabase();
        const data=await NewStudentRegistration.find();
       data.sort((a, b) => Number(b.marks) - Number(a.marks));
        return NextResponse.json(data,
            {status:200});
    }
    catch(error){
        console.log(error);
    } 
};

export async function DELETE(req:NextRequest) {
    try{
        await connectToDatabase();
        const searchParam=req.nextUrl.searchParams;
        const id=searchParam.get('id');
        const checkCandidate=await NewStudentRegistration.findOne({_id:id});
        if(!checkCandidate){
            return NextResponse.json({message:"Candidate does not exist!"},{status:404})
        };
        await NewStudentRegistration.findByIdAndDelete({_id:id});
        return NextResponse.json({message:"Candidate has been deleted!"},{status:200})
    }
    catch(error){
        console.log(error)
    }
    
}


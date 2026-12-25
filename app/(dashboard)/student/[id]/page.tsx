'use client'
import axios from "axios";
import { useRouter } from "next/navigation";
import React, { useEffect, useState, use } from "react";
import { FaArrowLeft } from "react-icons/fa";
import { PaymentContextProvider } from "../../../../Context/PaymentContent";
import NavToMarksheet from "./NavToMarksheet";
import { StudentDTO } from "@/types";
import { SessionProvider } from "next-auth/react";
import Image from "next/image";
 const PaymentDetails =React.lazy(()=>import("../../../../components/paymentDetails/PaymentDetails"));

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params); // ✅ unwrap params
  const [studentDetails, setStudentDetails] = useState<StudentDTO>();
  const router=useRouter();
  useEffect(() => {
    axios.get(`/api/students/${id}`)
      .then(res => {
        if (res?.data) {
          setStudentDetails(res.data);
        }
      })
      .catch(error => {
        console.error("Error fetching student:", error);
      });
  }, [id]);
  console.log("studentDetails",studentDetails)

  return (
      <div>
       
         <div className="flex items-center justify-between ">
            <div className="flex items-center gap-3">
                <FaArrowLeft className="cursor-pointer" size={30} onClick={()=>router.back()}/>
                <h1 className="text-2xl"> Student&apos;s Details</h1>
            </div>
            <NavToMarksheet {...{
                name:studentDetails?.name||'',
                rollno:studentDetails?.rollno||'',
                cur_class:studentDetails?.current_class||'',
                father_name:studentDetails?.father_name||'',
                mother_name:studentDetails?.mother_name||'',
                birth_date:studentDetails?.dob||'16-09-1997',
                section:studentDetails?.section||'A',
                district:studentDetails?.address?.district||'Coochbehar',
                }}/>
            
        </div>    
        <h2 className="text-xl mt-7 mb-3">Personal Details</h2>
        <div className="flex gap-5 items-center">
           <div className='w-30 h-30 relative'>
              <Image src={studentDetails?.profileImage||'/user_icon.png'} alt={studentDetails?.name||'Student'}
              fill={true}
              className='rounded-md'
              unoptimized
              />
          </div>
          <div className="grid md:grid-cols-3 flex-1 border-gray-400 border p-5 rounded-md gap-3">
          <div>
            <span> Name : </span>
            <span>{studentDetails?.name}</span>
          </div>
          <div>
            <span> Roll No : </span>
            <span>{studentDetails?.rollno}</span>
          </div>
          <div>
            <span> Phone : </span>
            <span>{studentDetails?.phone}</span>
          </div>
          <div>
            <span> Class : </span>
            <span>{studentDetails?.current_class}</span>
          </div>

          <div>
            <span> Father&apos;s Name : </span>
            <span>{studentDetails?.father_name||'NA'}</span>
          </div>
          <div>
            <span> Mother&apos;s Name : </span>
            <span>{studentDetails?.mother_name||'NA'}</span>
          </div>    
        </div> 
        </div>
        
        <PaymentContextProvider monthly_fees={Number(studentDetails?.monthly_fees??0)} totalDues={Number(studentDetails?.dueFees??0)} personalInfo={
          { name:studentDetails?.name||'',
            roll_no:studentDetails?.rollno||'',
            class:studentDetails?.current_class||'',
            father_name:studentDetails?.father_name||'',
            reg_no:studentDetails?.reg_id||'',
            student_code:studentDetails?.student_code||'',
            
        }}>  
        <SessionProvider>
        <PaymentDetails idParam={{studentId:id}} endPoint="studentPayment"/>
        </SessionProvider>
        </PaymentContextProvider> 
      </div>
   );
}


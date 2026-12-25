'use client'
import axios from "axios";
import { useRouter } from "next/navigation";
import React, { useEffect, useState, use, Suspense } from "react";
import { FaArrowLeft } from "react-icons/fa";
import { PaymentContextProvider } from "../../../../Context/PaymentContent";
import { SessionProvider } from "next-auth/react";
import Image from "next/image";
import { TeacherDTO } from "@/types";
import dynamic from "next/dynamic";
const PaymentDetails = dynamic(
  () => import("../../../../components/paymentDetails/PaymentDetails"),
  {
    loading: () => <div>Loading...</div>,
  }
);

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params); // ✅ unwrap params
  const router=useRouter();

  const [teacherDetails, setTeacherDetails] = useState<TeacherDTO|null>(null);
  useEffect(() => {
    axios.get(`/api/teacher/${id}`)
      .then(res => {
        if (res?.data) {
          setTeacherDetails(res.data);
        }
      })
      .catch(error => {
        console.error("Error fetching student:", error);
      });
  }, [id]);
  
  return (
      <div>
        <div className="flex items-center gap-3">
           <FaArrowLeft className="cursor-pointer" size={30} onClick={()=>router.back()}/>
            <h1 className="text-2xl"> Teacher&apos;s Details</h1>
        </div>           
        <h2 className="text-xl mt-7 mb-3">Personal Details</h2>
        <div className="flex gap-5 items-center">
          <div className='w-30 h-30 relative'>
              <Image src={teacherDetails?.profileImage||'/user_icon.png'} alt={teacherDetails?.name||'Teacher'}
              fill={true}
              className='rounded-md'
              unoptimized
              />
          </div>
           <div className="grid md:grid-cols-3 flex-1 border-gray-400 border p-5 rounded-md gap-3">
          <div>
            <span> Name : </span>
            <span>{teacherDetails?.name}</span>
          </div>
          <div>
            <span> Email : </span>
            <span>{teacherDetails?.email}</span>
          </div>
          <div>
            <span> Phone : </span>
            <span>{teacherDetails?.phone}</span>
          </div>
          <div>
            <span> Address : </span>
            <span>{teacherDetails?.address}</span>
          </div>
          <div>
            <span> Qualification : </span>
            <span>{teacherDetails?.qualification||'NA'}</span>
          </div>
          <div>
            <span> Monthly Salary : </span>
            <span>{teacherDetails?.monthly_salary}</span>
          </div>    
        </div> 
        </div>
      
        <PaymentContextProvider monthly_fees={Number(teacherDetails?.monthly_salary??0)} 
        personalInfo={
          { name:teacherDetails?.name||'',
            phone:teacherDetails?.phone||'',
            address:teacherDetails?.address||'',                                                  
        }}>
          <SessionProvider>         
              <PaymentDetails idParam={{teacherId:id}} endPoint="teacherPayment"/>
          </SessionProvider>
        </PaymentContextProvider>  
            
      </div>
   );
}



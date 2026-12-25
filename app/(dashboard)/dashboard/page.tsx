
import React from 'react'
import MonthlyOverview from './MonthlyOverview';
import TeacherPayment from '@/models/teacherPayment';
import { StudentPayment } from '@/models/studentPayment';
import { Teacher } from '@/models/teacher';
import { connectToDatabase } from '@/lib/mongoose';
import { Student } from '@/models/students';

const Page = async () => {
    let overallData;

     try {
        await connectToDatabase();
        const [studentCount, teacherCount, studentAgg, teacherAgg] =
          await Promise.all([
            Student.countDocuments(),
            Teacher.countDocuments(),
    
            StudentPayment.aggregate([
              { $sort: { createdAt: -1 } },
              {
                $group: {
                  _id: "$studentId",
                  lastDue: { $first: "$due_fees" },
                  totalPaid: { $sum: { $toInt: "$paid_amount" } }
                }
              },
              {
                $group: {
                  _id: null,
                  totalDue: { $sum: { $toInt: "$lastDue" } },
                  totalPaid: { $sum: "$totalPaid" }
                }
              }
            ]),
    
            TeacherPayment.aggregate([
              { $sort: { createdAt: -1 } },
              {
                $group: {
                  _id: "$teacherId",
                  lastDue: { $first: "$due_fees" },
                  totalPaid: { $sum: { $toInt: "$paid_amount" } }
                }
              },
              {
                $group: {
                  _id: null,
                  totalDue: { $sum: { $toInt: "$lastDue" } },
                  totalPaid: { $sum: "$totalPaid" }
                }
              }
            ])
          ]);
          overallData={
            studentCount,
            teacherCount,
            total_student_paid_amount: studentAgg[0]?.totalPaid || 0,
            total_student_due_amount: studentAgg[0]?.totalDue || 0,
            total_teacher_paid_amount: teacherAgg[0]?.totalPaid || 0,
            total_teacher_due_amount: teacherAgg[0]?.totalDue || 0
          };
        
      } 
      catch (error) {
        console.error("API Error:", error);
    
      }
    
    
  return (
    <div className='flex gap-5 flex-wrap text-white'>
        <div className='md:p-10 p-5 bg-gray-700 h-max flex flex-col items-center gap-5 rounded-sm' style={{boxShadow:'0px 0px 10px rgba(0,0,0,0.3)'}}>
            <h1 className='text-4xl font-semibold text-pink-300'>{overallData?.studentCount}</h1>
            <p>Students</p>
        </div>
        <div className='md:p-10 p-5 bg-gray-700 h-max flex flex-col items-center gap-5 rounded-sm' style={{boxShadow:'0px 0px 10px rgba(0,0,0,0.3)'}}>
            <h1 className='text-4xl font-semibold text-purple-300'>{overallData?.teacherCount}</h1>
            <p>Teachers</p>
        </div>
        <div className='md:p-10 p-5 bg-gray-700 flex flex-col items-center gap-5 rounded-sm' style={{boxShadow:'0px 0px 10px rgba(0,0,0,0.3)'}}>
             <p className='text-sm text-gray-300'>Overall</p>
            <h1 className='text-3xl text-green-300 font-semibold'>Rs. {overallData?.total_student_paid_amount}</h1>
            <p> Received Student payments</p>
        </div>
        <div className='md:p-10 p-5 bg-gray-700 flex flex-col items-center gap-5 rounded-sm' style={{boxShadow:'0px 0px 10px rgba(0,0,0,0.3)'}}>
              <p className='text-sm text-gray-300'>Overall</p>
            <h1 className='text-3xl text-red-300 font-semibold'>Rs. {overallData?.total_student_due_amount}</h1>
            <p> Due Student Payments</p>
        </div>
        <div className='md:p-10 p-5 bg-gray-700 flex flex-col items-center gap-5 rounded-sm' style={{boxShadow:'0px 0px 10px rgba(0,0,0,0.3)'}}>
            <p className='text-sm text-gray-300'>Overall</p>
            <h1 className='text-3xl text-green-300 font-semibold'>Rs. {overallData?.total_teacher_paid_amount}</h1>
            <p>Paid Teacher Payments</p>
        </div>
        <div className='md:p-10 p-5 bg-gray-700 h-max flex flex-col items-center gap-5 rounded-sm' style={{boxShadow:'0px 0px 10px rgba(0,0,0,0.3)'}}>
            <p className='text-sm text-gray-300'>Overall</p>
            <h1 className='text-3xl text-red-300 font-semibold'>Rs. {overallData?.total_teacher_due_amount}</h1>
            <p>Due Teacher Payments</p>
        </div>
       <MonthlyOverview/>
    </div>
  )
}

export default Page
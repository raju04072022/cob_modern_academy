'use client'
import Loader from '@/components/Loader/Loader';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import React, { useState } from 'react'

const fetchOverview = async (month: string) => {
  const res = await axios.get(`/api/overview/monthly?month=${month}`)
  return res.data
}

const MonthlyOverview = () => {
    const [selectedMonth, setSelectedMonth]=useState(new Date().toISOString().slice(0, 7));
     const { data: overview, isLoading, isError } = useQuery({
    queryKey: [selectedMonth],
    queryFn: () => fetchOverview(selectedMonth),
    staleTime: 1000 * 30,
  })
   
  return (
    isLoading?
    <Loader/>
    :<div className='md:p-10 p-5  bg-gray-700 h-max flex flex-col gap-5 rounded-sm' style={{boxShadow:'0px 0px 10px rgba(0,0,0,0.3)'}}>
        <input type='month'  defaultValue={selectedMonth} className='border p-2 text-gray-800 bg-gray-400'
        onChange={(e)=>{
            setSelectedMonth(e.target.value);
        }}
        />
        <div className='flex gap-5 flex-col md:flex-row'>
            <div className='md:p-10 p-5 bg-gray-700 h-max flex flex-col gap-5 rounded-sm' style={{boxShadow:'0px 0px 10px rgba(0,0,0,0.3)'}}>
                <h2 className='text-sm text-gray-300'>Month wise student payment status</h2>
                <div className='flex items-center gap-2'>
                <div className='w-5 h-5 bg-blue-300 rounded-sm'></div>
                <span>Grant Total</span>
                <span className='text-blue-300 font-semibold text-2xl'>Rs. {overview?.student_grant_total||0}</span>
            </div>
            <div className='flex items-center gap-2'>
                <div className='w-5 h-5 bg-green-300 rounded-sm'></div>
                <span>Collected</span>
                <span className='text-green-300 font-semibold text-2xl'>Rs. {overview?.total_student_paid_amount||0}</span>
            </div>
            <div className='flex items-center gap-2'>
                <div className='w-5 h-5 bg-red-300 rounded-sm'></div>
                <span>Due</span>
                <span className='text-red-300 font-semibold text-2xl'>Rs. {overview?.total_student_due_amount||0}</span>
            </div>
                          
            </div>
            <div className='md:p-10 p-5 bg-gray-700 h-max flex flex-col gap-5 rounded-sm' style={{boxShadow:'0px 0px 10px rgba(0,0,0,0.3)'}}>
                
                <h2 className='text-sm text-gray-300'>Month Wise Teacher Payment Status</h2>
            
                <div className='flex items-center gap-2'>
                <div className='w-5 h-5 bg-blue-300 rounded-sm'></div>
                <span> Grant Total</span>
                <span className='text-blue-300 font-semibold text-2xl'>Rs. {overview?.teacher_grant_total||0}</span>
            </div>
            <div className='flex items-center gap-2'>
                <div className='w-5 h-5 bg-green-300 rounded-sm'></div>
                <span>Paid</span>
                <span className='text-green-300 font-semibold text-2xl'>Rs. {overview?.total_teacher_paid_amount||0}</span>
            </div>
            <div className='flex items-center gap-2'>
                <div className='w-5 h-5 bg-red-300 rounded-sm'></div>
                <span>Due</span>
                <span className='text-red-300 font-semibold text-2xl'>Rs. {overview?.total_teacher_due_amount||0}</span>
            </div>                         
            </div>
        </div>
        </div>
  )
}

export default MonthlyOverview;
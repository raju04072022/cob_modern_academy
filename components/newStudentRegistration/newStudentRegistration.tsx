
'use client'
import React, { FormEvent, useState } from 'react'
const Modal=React.lazy(()=>import("./../../components/modal/Modal"));
import { Button } from '../Button';
import axios from 'axios';
import Notification from '../Notification/Notifcation';
import { ErrorMessage } from './../../utility/errorMessage';
import { classOptions } from '@/constant';

type Props={
    open:boolean,
    setOpen:(val:boolean)=>void
}

export default function NewStudentRegistration  ({
    open,
    setOpen,
}:Props)  {
    const [loading, setLoading]=useState(false);

    const handleSubmit=async(e:FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        if(loading) return;
        try{
            setLoading(true);
            const formData=new FormData(e.currentTarget);
             const rawData = Object.fromEntries(formData.entries()) as Record<string, string>;
         const {pin, village, po, state, country,ps, district,dob,...rest}=rawData;
        const data={
            ...rest,
            dob:new Date(dob).toISOString().split("T")[0],
            address:{
                pin, village, po, state, country, district, ps
            }
        }
            const url=`/api/newStudentRegistration`;
            const method='post';
            const res=await axios({method, url, data});
            if(res){
                console.log("res",res)
                setOpen(false);
                Notification.success('You have registered successfully')
            }
        }
        catch(error){
          ErrorMessage(error);
        }
        finally{
            setLoading(false);
        }
    }
   
  return (
     <Modal
          width={window.innerWidth>768?'60vw':'100vw'}
          title={'ONLINE ADMISSION'}
          open={open}
          onCancel={()=>{setOpen(false)}}
          onOk={()=>{
            setOpen(false);  
          }}
          footer={false}
          >            
            <form className="flex flex-col gap-5 p-3"
            // encType='multipart/form-data'
            onSubmit={handleSubmit}
            >
                <h1 className='text-lg font-semibold text-gray-600'>PERSONAL DETAILS</h1>
                <div className='grid md:grid-cols-2 gap-5'>
                        <div className="flex flex-col gap-2">
                            <label className="text-gray-700" htmlFor="name">Name</label>
                            <input required name="name" type="text" placeholder="Enter your name" className="text-gray-700 border border-gray-400 px-5 py-2"/>
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className="text-gray-700" htmlFor="phone">Phone</label>
                            <input required name="phone" type="text" placeholder="Enter your phone number" className="text-gray-700 border border-gray-400 px-5 py-2"/>
                        </div>
                        <div className="flex flex-col gap-3">
                            <label className="text-gray-700" htmlFor="gender">Gender</label>
                            <select name="gender"
                            className="text-gray-700 border border-gray-500 px-5 py-2">
                                {['Select','Male','Female']?.map(item=>(
                                    <option key={item} value={item==='Select'?'':item}>{item}</option>
                                ))}
                            </select>
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className="text-gray-700" htmlFor="dob">DOB</label>
                            <input required name="dob" type="date" placeholder="Enter your DOB" className="text-gray-700 border border-gray-400 px-5 py-2"/>
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className="text-gray-700" htmlFor="father_name">Father&apos;s Name</label>
                            <input name="father_name" type="text" placeholder="Enter your father's name" className="text-gray-700 border border-gray-400 px-5 py-2"/>
                        </div>
                         <div className="flex flex-col gap-2">
                            <label className="text-gray-700" htmlFor="father_ocupation">Father&apos;s Ocupation</label>
                            <input name="father_ocupation" type="text" placeholder="Enter your father's ocupation" className="text-gray-700 border border-gray-400 px-5 py-2"/>
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className="text-gray-700" htmlFor="mother_name">Mother&apos;s Name</label>
                            <input name="mother_name" type="text" placeholder="Enter your mother's name" className="text-gray-700 border border-gray-400 px-5 py-2"/>
                        </div>
                          <div className="flex flex-col gap-2">
                            <label className="text-gray-700" htmlFor="mother_ocupation">Mother&apos;s Ocupation</label>
                            <input name="mother_ocupation" type="text" placeholder="Enter your mother's ocupation" className="text-gray-700 border border-gray-400 px-5 py-2"/>
                        </div>
                         <div className="flex flex-col gap-2">
                            <label className="text-gray-700" htmlFor="family_income">Annual Family Income</label>
                            <input name="family_income" type="text" placeholder="Enter your family income" className="text-gray-700 border border-gray-400 px-5 py-2"/>
                        </div>
                </div>
                
                  <h1 className='text-lg font-semibold text-gray-600 mt-5'>ADDRESS</h1>
                  <div className='grid md:grid-cols-2 gap-5'>
                        <div className="flex flex-col gap-2">
                            <label className="text-gray-700" htmlFor="village">Village/Ward No.</label>
                            <input name="village" type="text" placeholder="Enter your village/ward No." className="text-gray-700 border border-gray-400 px-5 py-2"/>
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className="text-gray-700" htmlFor="po">PO (Post Office)</label>
                            <input name="po" type="text" placeholder="Enter your PO." className="text-gray-700 border border-gray-400 px-5 py-2"/>
                        </div>
                         <div className="flex flex-col gap-2">
                            <label className="text-gray-700" htmlFor="ps">PS (Police Station)</label>
                            <input name="ps" type="text" placeholder="Enter your PS." className="text-gray-700 border border-gray-400 px-5 py-2"/>
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className="text-gray-700" htmlFor="district">District</label>
                            <input name="district" type="text" placeholder="Enter your district." className="text-gray-700 border border-gray-400 px-5 py-2"/>
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className="text-gray-700" htmlFor="pin">PIN Code</label>
                            <input name="pin" type="text" placeholder="Enter your pin code." className="text-gray-700 border border-gray-400 px-5 py-2"/>
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className="text-gray-700" htmlFor="state">State</label>
                            <input name="state" type="text" defaultValue={'West Bengal'} placeholder="Enter your State" className="text-gray-700 border border-gray-400 px-5 py-2"/>
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className="text-gray-700" htmlFor="country">Country</label>
                            <input name="country" type="text" defaultValue={'India'} placeholder="Enter your country" className="text-gray-700 border border-gray-400 px-5 py-2"/>
                        </div>
                </div>

                 <h1 className='text-lg font-semibold text-gray-600 mt-5'>ACADEMIC DETAILS</h1>
                 <div className='grid md:grid-cols-2 gap-5'>
                        <div className="flex flex-col gap-3">
                            <label className="text-gray-700" htmlFor="class">Class</label>
                            <select required name="class"
                            className="text-gray-700 border border-gray-500 px-5 py-2">
                                {classOptions?.map(item=>(
                                    <option key={item} value={item==='Select'?'':item}>{item}</option>
                                ))}
                            </select>
                        </div>
                    
                        <div className="flex flex-col gap-2">
                            <label className="text-gray-700" htmlFor="marks">Marks Obtained in Last Exam (Percentage %)</label>
                            <input name="marks" type="text" placeholder="Enter your marks" className="text-gray-700 border border-gray-400 px-5 py-2"/>
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className="text-gray-700" htmlFor="school">Last Attended School</label>
                            <input name="school" type="text" placeholder="Enter your last school" className="text-gray-700 border border-gray-400 px-5 py-2"/>
                        </div>
                </div>
                
                {/* <div className="flex flex-col gap-2">
                    <label className="text-gray-700" htmlFor="markSheet">Uplaod Marksheet</label>
                    <input name="markSheet" type="file" placeholder="Enter your name" className="text-gray-700 border border-gray-400 px-5 py-2"/>
                </div> */}

                <div className="flex justify-center gap-5 item-center">
                    <button
                    disabled={loading}
                     className="bg-blue-600 px-5 py-2 text-white transition hover:scale-105 cursor-pointer rounded-md">{loading?'Submiting...':'Submit'}</button>
                    <Button type="secondary" title="Cancel" onClick={()=>setOpen(false)}/>
                </div>  

            </form>         
          </Modal>
  )
}

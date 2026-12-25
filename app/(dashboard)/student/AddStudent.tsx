import axios from "axios";
import React, { Dispatch, FormEvent, SetStateAction } from "react";
import { Button } from "../../../components/Button";
import Notification from "../../../components/Notification/Notifcation";
import { classOptions, sectionOptions } from "@/constant";
import { StudentDTO } from "@/types";
import { useRouter } from "next/navigation";
const Modal=React.lazy(()=>import("../../../components/modal/Modal"));

type Props={
    open:boolean,
    type:string,
    setOpen:Dispatch<SetStateAction<boolean>>,
   
    editParam:StudentDTO|null,
}

export default function AddStudentModal({
    open,
    type,
    setOpen,

    editParam
}:Props
){
     const router=useRouter();
        
    const handleSubmit=async(e:FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        const form=e.currentTarget;
        const formData=new FormData(form);
         const rawData = Object.fromEntries(formData.entries()) as Record<string, string>;
         const {pin, village, po,ps, state, country, district,dob,...rest}=rawData;
        const data={
            ...rest,
            dob:new Date(dob).toISOString().split("T")[0],
            address:{
                pin, village, po,ps, state, country, district
            }
        }
       
         
       const method=type==='add'?'post':'patch';
       const url=type==='add'?'/api/students':`/api/students?id=${editParam?._id}`;
       
       try{
            await axios({method, url,data});
            
            setOpen(false)
            Notification.success(`Student has been ${type==='add'?'added':'updated'}`);
            router.refresh();
       }
       catch(error){
         console.log(error);
         Notification.error('Something went wrong!');
       }  
    }
  return(
    <>
     <Modal
      width='40vw'
      title={type==='edit'?'Edit Student':"Add Student"}
      open={open}
      onCancel={()=>{setOpen(false)}}
      onOk={()=>{
        setOpen(false);  
      }}
      footer={false}
      >
       <div className="flex flex-col gap-10 ">
            <form className="flex flex-col gap-5" onSubmit={handleSubmit}
            // encType="multipart/form-data"
            
            >
                 <h1 className=" text-lg">PERSONAL DETAILS</h1>
                
                <div className="flex flex-col gap-3">
                    <label className="text-gray-700" htmlFor="name">Name</label>
                    <input required name="name"
                     defaultValue={type === 'edit' ? editParam?.name : ''}
                     type="text" placeholder="Enter name" className="text-gray-700 border border-gray-500 px-5 py-2"/>
                </div>
                <div className="flex flex-col gap-3">
                    <label className="text-gray-700" htmlFor="phone">Gender</label>
                    <select name="gender"
                     defaultValue={type === 'edit' ? editParam?.gender : ''}
                     className="text-gray-700 border border-gray-500 px-5 py-2">
                        {['Select','Male','Female']?.map(item=>(
                            <option key={item} value={item==='Select'?'':item}>{item}</option>
                        ))}
                    </select>
                </div>

                 <div className="flex flex-col gap-3">
                    <label className="text-gray-700" htmlFor="dob">DOB</label>
                    <input required name="dob"
                     defaultValue={type === 'edit' ? editParam?.dob : ''}
                     type="date" placeholder="Enter DOB" className="text-gray-700 border border-gray-500 px-5 py-2"/>
                </div>
                 <div className="flex flex-col gap-3">
                    <label className="text-gray-700" htmlFor="father_name">Father&apos;s Name</label>
                    <input
                    defaultValue={type === 'edit' ? editParam?.father_name : ''}
                      name="father_name" type="text" placeholder="Enter father's name" className="text-gray-700 border border-gray-500 px-5 py-2"/>
                </div>
                <div className="flex flex-col gap-3">
                    <label className="text-gray-700" htmlFor="mother_name">Mother&apos;s Name</label>
                    <input  name="mother_name"
                    defaultValue={type === 'edit' ? editParam?.mother_name : ''}
                     type="text" placeholder="Enter mother's name" className="text-gray-700 border border-gray-500 px-5 py-2"/>
                </div>
               
                <div className="flex flex-col gap-3">
                    <label className="text-gray-700" htmlFor="phone">Phone</label>
                    <input required name="phone"
                     defaultValue={type === 'edit' ? editParam?.phone : ''}
                     type="text" placeholder="Enter phone number" className="text-gray-700 border border-gray-500 px-5 py-2"/>
                </div>
                 <h1 className="mt-5 text-lg">ACADEMIC DETAILS</h1>                        
                <div className="flex flex-col gap-3">
                    <label className="text-gray-700" htmlFor="current_class">Class</label>
                    <select required name="current_class"
                     defaultValue={type === 'edit' ? editParam?.current_class : ''}
                     className="text-gray-700 border border-gray-500 px-5 py-2">
                        {classOptions?.map(item=>(
                            <option key={item} value={item==='Select'?'':item}>{item}</option>
                        ))}
                    </select>
                </div>
                <div className="flex flex-col gap-3">
                    <label className="text-gray-700" htmlFor="section">Section</label>
                    <select required name="section"
                     defaultValue={type === 'edit' ? editParam?.section : ''}
                     className="text-gray-700 border border-gray-500 px-5 py-2">
                        {sectionOptions?.map(item=>(
                            <option key={item} value={item==='Select'?'':item}>{item}</option>
                        ))}
                    </select>
                </div>
                
                 <div className="flex flex-col gap-3">
                    <label className="text-gray-700" htmlFor="email">Assign Roll No</label>
                    <input required name="rollno"
                     defaultValue={type === 'edit' ? editParam?.rollno: ''}
                     type="text" placeholder="Enter roll no" className="text-gray-700 border border-gray-500 px-5 py-2"/>
                </div>
                <div className="flex flex-col gap-3">
                    <label className="text-gray-700" htmlFor="monthly_fees">Monthly Fees</label>
                    <input required name="monthly_fees"
                    defaultValue={type === 'edit' ? editParam?.monthly_fees : ''}
                     type="text" placeholder="Enter Monthly Fees" className="text-gray-700 border border-gray-500 px-5 py-2"/>
                </div>
                <div className="flex flex-col gap-3">
                    <label className="text-gray-700" htmlFor="registration_fees">Admission/Readmission Fees</label>
                    <input required name="registration_fees" 
                     defaultValue={type === 'edit' ? editParam?.registration_fees : ''}
                    type="text" placeholder="Enter Registration Fees" className="text-gray-700 border border-gray-500 px-5 py-2"/>
                </div>
                 <div className="flex flex-col gap-3">
                    <label className="text-gray-700" htmlFor="pay_date">Admission Date</label>
                    <input required name="admission_date"
                     defaultValue={type === 'edit' ? editParam?.admission_date : ''}
                     type="date" placeholder="Selet date" className="text-gray-700 border border-gray-500 px-5 py-2"/>
                </div>
               
                <h1 className="mt-5 text-lg">ADDRESS</h1>
                <div className="flex flex-col gap-3">
                    <label className="text-gray-700" htmlFor="village">Village/Ward No.</label>
                    <input
                    defaultValue={type === 'edit' ? editParam?.address?.village : ''}
                    name="village" type="text" placeholder="Enter village/ward No." className="text-gray-700 border border-gray-500 px-5 py-2"/>
                </div>
                 <div className="flex flex-col gap-3">
                    <label className="text-gray-700" htmlFor="po">Post Office (PO)</label>
                    <input
                    defaultValue={type === 'edit' ? editParam?.address?.po : ''}
                      name="po" type="text" placeholder="Enter post office" className="text-gray-700 border border-gray-500 px-5 py-2"/>
                </div>
                 <div className="flex flex-col gap-3">
                    <label className="text-gray-700" htmlFor="ps">Police Station (PS)</label>
                    <input
                    defaultValue={type === 'edit' ? editParam?.address?.ps : ''}
                      name="ps" type="text" placeholder="Enter police station" className="text-gray-700 border border-gray-500 px-5 py-2"/>
                </div>
                 <div className="flex flex-col gap-3">
                    <label className="text-gray-700" htmlFor="district">District</label>
                    <input
                    defaultValue={type === 'edit' ? editParam?.address?.district : 'Coochbehar'}
                      name="district" type="text" placeholder="Enter district" className="text-gray-700 border border-gray-500 px-5 py-2"/>
                </div>
                <div className="flex flex-col gap-3">
                    <label className="text-gray-700" htmlFor="pin">PIN</label>
                    <input
                    defaultValue={type === 'edit' ? editParam?.address?.pin : ''}
                      name="pin" type="text" placeholder="Enter PIN" className="text-gray-700 border border-gray-500 px-5 py-2"/>
                </div>
                <div className="flex flex-col gap-3">
                    <label className="text-gray-700" htmlFor="state">State</label>
                    <input
                    defaultValue={type === 'edit' ? editParam?.address?.state : 'West Bengal'}
                      name="state" type="text" placeholder="Enter State" className="text-gray-700 border border-gray-500 px-5 py-2"/>
                </div>
                 <div className="flex flex-col gap-3">
                    <label className="text-gray-700" htmlFor="country">Country</label>
                    <input
                    defaultValue={type === 'edit' ? editParam?.address?.country : 'India'}
                      name="country" type="text" placeholder="Enter country" className="text-gray-700 border border-gray-500 px-5 py-2"/>
                </div>
                               
                <div className="flex justify-center gap-5 item-center">
                    <button className="bg-blue-600 px-5 py-2 text-white transition hover:scale-105 cursor-pointer rounded-md">{type==='edit'?'Save':'Submit'}</button>
                    <Button type="secondary" title="Cancel" onClick={()=>setOpen(false)}/>
                </div>             
            </form>          
        </div>
      </Modal>
    </>
  )
}

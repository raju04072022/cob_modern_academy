import axios from "axios";
import React, { Dispatch, FormEvent, SetStateAction } from "react";
import { Button } from "../../../components/Button";
import Notification from "../../../components/Notification/Notifcation";
import { ErrorMessage } from "@/utility/errorMessage";
import { TeacherDTO } from "@/types";
const Modal=React.lazy(()=>import("../../../components/modal/Modal"));

type Props={
    open:boolean,
    type:string,
    setOpen:Dispatch<SetStateAction<boolean>>,
    getTeachers:()=>void,
    editParam:TeacherDTO|null,
}

export default function AddTeacherModal({
    open,
    type,
    setOpen,
    getTeachers,
    editParam
}:Props
){
    const handleSubmit=async(e:FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        const form=e.currentTarget;
        const formData=new FormData(form);
        //  const data =  Object.fromEntries(formData.entries());
         const method=type==='add'?'post':'patch';
         const url=type==='add'?'/api/teacher':`/api/teacher?id=${editParam?._id}`;
         try{
            await axios({method,url, data:formData});
            getTeachers();
            setOpen(false);
            Notification.success(`Teacher has been ${type==='add'?'added':'updated'}`)
         }
         catch(err){
            console.log(err);
           ErrorMessage(err);
         }    
    }

    const inputClass ="text-gray-700 border border-gray-500 px-5 py-2 rounded-md";

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0];

  if (!file) return;

  const maxSize = 500 * 1024; // 500 KB

  if (file.size > maxSize) {
    alert("File size must be less than 500KB");
    e.target.value = ""; // reset input
    return;
  }

  console.log("Valid file:", file);
};

  return(
    <>
     <Modal
     width={typeof window !== "undefined"&&window.innerWidth>768?'40vw':'100vw'}
      title={type==='edit'?'Edit Teacher':"Add Teacher"}
      open={open}
      onCancel={()=>{setOpen(false)}}
      onOk={()=>{
        setOpen(false);  
      }}
      footer={false}
      >
       <div className="flex flex-col gap-10">
            <form className="flex flex-col gap-8" onSubmit={handleSubmit} 
            encType="multipart/form-data"       
            >
                <div className="flex flex-col gap-3">
                    <label className="text-gray-700" htmlFor="name">Name</label>
                    <input required name="name"
                     defaultValue={type === 'edit' ? editParam?.name : ''}
                     type="text" placeholder="Enter name" className="text-gray-700 border border-gray-500 px-5 py-2"/>
                </div>
                <div className="flex flex-col gap-3">
                    <label className="text-gray-700" htmlFor="email">Email</label>
                    <input required name="email"
                     defaultValue={type === 'edit' ? editParam?.email: ''}
                     type="text" placeholder="Enter email" className="text-gray-700 border border-gray-500 px-5 py-2"/>
                </div>
                <div className="flex flex-col gap-3">
                    <label className="text-gray-700" htmlFor="phone">Phone</label>
                    <input required name="phone"
                     defaultValue={type === 'edit' ? editParam?.phone : ''}
                     type="text" placeholder="Enter phone number" className="text-gray-700 border border-gray-500 px-5 py-2"/>
                </div>
                <div className="flex flex-col gap-3">
                    <label className="text-gray-700" htmlFor="phone">Gender</label>
                    <select required name="gender"
                     defaultValue={type === 'edit' ? editParam?.gender : ''}
                     className="text-gray-700 border border-gray-500 px-5 py-2">
                        {['Select','Male','Female']?.map(item=>(
                            <option key={item} value={item==='Select'?'':item}>{item}</option>
                        ))}
                    </select>
                </div>
                <div className="flex flex-col gap-3">
                    <label className="text-gray-700" htmlFor="qualification">Qualification</label>
                    <input required name="qualification"
                     defaultValue={type === 'edit' ? (editParam?.qualification??'') : ''}
                     type="text" placeholder="Enter qualification" className="text-gray-700 border border-gray-500 px-5 py-2"/>
                </div>
                <div className="flex flex-col gap-3">
                    <label className="text-gray-700" htmlFor="subject">Subject</label>
                    <input required name="subject"
                     defaultValue={type === 'edit' ? (editParam?.subject??'') : ''}
                     type="text" placeholder="Enter subject" className="text-gray-700 border border-gray-500 px-5 py-2"/>
                </div>
                
                <div className="flex flex-col gap-3">
                    <label className="text-gray-700" htmlFor="monthly_fees">Monthly Salary</label>
                    <input required name="monthly_salary"
                    defaultValue={type === 'edit' ? editParam?.monthly_salary : ''}
                     type="text" placeholder="Enter Monthly Fees" className="text-gray-700 border border-gray-500 px-5 py-2"/>
                </div>              
              
                <div className="flex flex-col gap-3">
                    <label className="text-gray-700" htmlFor="address">Address</label>
                    <input
                    defaultValue={type === 'edit' ? editParam?.address : ''}
                     required name="address" type="text" placeholder="Enter address" className="text-gray-700 border border-gray-500 px-5 py-2"/>
                </div>
                <div className="flex flex-col gap-3">
                    <label className="text-gray-700" htmlFor="remarks">Remarks</label>
                    <input required name="remarks"
                     defaultValue={type === 'edit' ? (editParam?.remarks??'') : ''}
                     type="text" placeholder="Enter remarks" className="text-gray-700 border border-gray-500 px-5 py-2"/>
                </div>
                 <div className="flex flex-col gap-3">
                    <label htmlFor="file" className="text-gray-700">
                        Profile Image
                    </label>
                    <input
                        name="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        type="file"
                        className={inputClass}
                        onChange={handleFileChange}
                    />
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

import axios from "axios";
import React, { Dispatch, SetStateAction } from "react";
import Notification from "../../../components/Notification/Notifcation";
import { ErrorMessage } from "@/utility/errorMessage";
import { useRouter } from "next/navigation";
const Modal=React.lazy(()=>import("../../../components/modal/Modal"));
type DeleteDTO={
  name:string,
  id:string|undefined
}
type Props={
    open:boolean,
    setOpen:Dispatch<SetStateAction<boolean>>,
    deleteParam:DeleteDTO|null,
   
}
export default function DeleteStudent(
    {
        open,
        setOpen,
        deleteParam,
     
    }:Props

){
    const router=useRouter();
    const deleteHandler=()=>{
        axios.delete(`/api/students?id=${deleteParam?.id}`)  
                .then(res=>{
                    if(res){
                        
                         setOpen(false);
                         Notification.success("Student has been deleted successfully.");
                         router.refresh();
                    }
                })
                .catch(error=>{
                     ErrorMessage(error);
                })
    }
    return(
         <Modal
             width='40vw'
              title={'Delete Student'}
              open={open}
              onCancel={()=>{setOpen(false)}}
              onOk={()=>{
               deleteHandler(); 
              }}
              footer={true}
              >
                <span className="text-center">Are you sure, you want to delete the student, <b>{deleteParam?.name}</b>?</span>
              </Modal>
    )
}
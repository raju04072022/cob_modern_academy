import axios from "axios";
import React, { Dispatch, SetStateAction } from "react";
import Notification from "../../../components/Notification/Notifcation";
import { ErrorMessage } from "@/utility/errorMessage";
const Modal=React.lazy(()=>import("../../../components/modal/Modal"));

type Props={
    open:boolean,
    setOpen:Dispatch<SetStateAction<boolean>>,
    deleteParam:{name:string, id:string},
    getTeachers:()=>void,
}
export default function DeleteTeacher(
    {
        open,
        setOpen,
        deleteParam,
        getTeachers,
    }:Props

){
    const deleteHandler=()=>{
        axios.delete(`/api/teacher?id=${deleteParam.id}`)  
                .then(res=>{
                    if(res){
                         getTeachers();
                         setOpen(false);
                         Notification.success('Teacher has been deleted');
                    }
                })
                .catch(error=>{
                    console.log(error);
                     ErrorMessage(error);
                })
    }
    return(
         <Modal
             width={typeof window !== "undefined"&&window.innerWidth>768?'40vw':'100vw'}
              title={'Delete Teacher'}
              open={open}
              onCancel={()=>{setOpen(false)}}
              onOk={()=>{
               deleteHandler(); 
              }}
              footer={true}
              >
                <span className="text-center">Are you sure, you want to delete the Teacher, <b>{deleteParam?.name}</b>?</span>
              </Modal>
    )
}
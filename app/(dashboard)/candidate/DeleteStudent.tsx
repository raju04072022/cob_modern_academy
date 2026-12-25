import axios from "axios";
import React, { Dispatch, SetStateAction } from "react";
import Notification from "./../../../components/Notification/Notifcation";
import { ErrorMessage } from "@/utility/errorMessage";
const Modal=React.lazy(()=>import("./../../../components/modal/Modal"));

type Props={
    open:boolean,
    setOpen:Dispatch<SetStateAction<boolean>>,
    deleteParam:{name:string, id:string},
    getCandidates:()=>void,
}
export const DeleteStudent=(
    {
        open,
        setOpen,
        deleteParam,
        getCandidates,
    }:Props

)=>{
    const deleteHandler=()=>{
        axios.delete(`/api/newStudentRegistration?id=${deleteParam.id}`)  
                .then(res=>{
                    if(res){
                        Notification.success('Candidate has been deleted')
                         getCandidates();
                         setOpen(false);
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
              title={'Delete Student'}
              open={open}
              onCancel={()=>{setOpen(false)}}
              onOk={()=>{
               deleteHandler(); 
              }}
              footer={true}
              >
                <span className="text-center">Are you sure, you want to delete the Candidate, <b>{deleteParam?.name}</b>?</span>
              </Modal>
    )
}
import axios from "axios";
import React, { useState } from "react";
import Notification from "@/components/Notification/Notifcation";
import { ErrorMessage } from "@/utility/errorMessage";
const Modal=React.lazy(()=>import("@/components/modal/Modal"));

type Props={
    open:boolean,
    setOpen:(val:boolean)=>void,
    deleteParam:{name:string, id:string},
    getToppers:()=>void,
}
export default function DeleteTopper(
    {
        open,
        setOpen,
        deleteParam,
        getToppers,
    }:Props

){
     const [loading, setLoading]=useState<boolean>(false);
    const deleteHandler=()=>{
        if (loading) return;
        setLoading(true);
        axios.delete(`/api/topper?id=${deleteParam.id}`) 
                .then(res=>{
                    if(res){
                         getToppers();
                         setOpen(false);
                         setLoading(false);
                         Notification.success('Topper has been deleted.')
                    }
                })
                .catch(error=>{
                    console.log(error)
                    setLoading(false);
                   ErrorMessage(error);
                })
    }
    return(
         <Modal
              width={typeof window !== "undefined"&&window.innerWidth>768?'40vw':'100vw'}
              title={'Delete Topper'}
              open={open}
              onCancel={()=>{setOpen(false)}}
              onOk={()=>{
               deleteHandler(); 
              }}
              footer={true}
              okButtonProps={{disabled:loading}}
              okText={loading?"Deleting...":"Confirm"}
              >
                <span className="text-center">Are you sure, you want to delete the Topper, <b>{deleteParam?.name}</b>?</span>
       </Modal>
    )
}
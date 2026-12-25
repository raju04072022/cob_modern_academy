'use client'

import { useState } from "react";
import AddStudentModal from "./AddStudent";
import { AddButton } from "@/components/Button";

export default function AddStudentFeature(){
     const [open, setOpen]=useState<boolean>(false);
    return (
        <>
          <AddButton onClick={()=>setOpen(true)} title='Add Student'/>
          <AddStudentModal open={open} type={"add"} setOpen={setOpen}
           editParam={null}/> 
        </>
        
    )
}
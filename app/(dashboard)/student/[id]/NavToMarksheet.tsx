'use client'
import { Button } from "@/components/Button";
import { usePathname, useRouter } from "next/navigation";
import React from 'react'

const NavToMarksheet = ({name, rollno,cur_class,father_name, mother_name, birth_date,
  section,
  district,

}:{
  name:string,
  rollno:string,
  cur_class:string,
  father_name:string,
  mother_name:string,
  birth_date:string,
  section:string,
  district:string,
}) => {
    const router=useRouter();
    const pathname = usePathname();
  return (
    <Button type="secondary" title="Generate Marksheet" onClick={()=>{
         const newPath = pathname.endsWith('/')
      ? `${pathname}marksheet`
      : `${pathname}/marksheet`;
       const query = new URLSearchParams({
      name,
      rollno,
      cur_class,
      father_name,
      mother_name,
      birth_date,
      section,
      district,

      }).toString();

      router.push(`${newPath}?${query}`);
              
    }}/>
  )
}

export default NavToMarksheet
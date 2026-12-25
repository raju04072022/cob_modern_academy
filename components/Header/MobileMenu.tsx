'use client'
import { useNavStore } from "@/store/navStore";
import { FaBars } from "react-icons/fa";

export default function MobileMenu(){
    const {setIsModelOpen}=useNavStore();
    return(
         <FaBars role="button" aria-label="Open navigation menu" size={20} className='cursor-pointer text-white md:hidden' onClick={()=>{
                setIsModelOpen(true);
              }}/>
    )
}
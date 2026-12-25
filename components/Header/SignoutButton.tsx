'use client'
import { signOut } from 'next-auth/react';
import { LogOut } from 'lucide-react';
export default function SignoutButton(){
    return(
         <button onClick={()=>{
          signOut({ callbackUrl: "/" })

        }} className='md:p-2 p-1 rounded-full color-white bg-red-600 cursor-pointer'>
          <LogOut className='w-4 h-4 md:w-5 md:h-5'/>
        </button>
    )
}
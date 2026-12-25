'use client'
import Image from 'next/image'
import React, { useState } from 'react'
import SignoutButton from './SignoutButton'
import ResetPasswordModel from '../../app/(auth)/login/ResetPasswordModel'

const UserInfo = ({name, email}:{name:string, email:string}) => {
    const [resetPasswordModel, setResetPasswordModel]=useState(false);
  return (
    <>
    <div className='flex items-center gap-3 md:gap-10 justify-right ml-auto' >
            <div className='flex gap-4 items-center cursor-pointer' onClick={()=>{
            setResetPasswordModel(true);
        }}>         
                <Image src={'/profile_icon.jpg'} alt={"user profile"} width={40} height={40} className='rounded-full hidden md:block'/> 
                <Image src={'/profile_icon.jpg'} alt={"user profile"} width={25} height={25} className='rounded-full md:hidden'/>            
                <span>{name}</span>
            </div>         
            <SignoutButton/>
           
     </div>
      <ResetPasswordModel
        email={email}
        open={resetPasswordModel}
        setOpen={setResetPasswordModel}
        />
     </>
  )
}

export default UserInfo
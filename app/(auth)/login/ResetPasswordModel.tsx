
import Modal from '@/components/modal/Modal';
import React, { useState } from 'react'
import classes from './style.module.css';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import axios from 'axios';
import Notification from '@/components/Notification/Notifcation';
import { ErrorMessage } from '@/utility/errorMessage';
import { signOut } from 'next-auth/react';

const ResetPasswordModel = ({open, setOpen, email}:{
    open:boolean,
    setOpen:(val:boolean)=>void,
    email:string,
}) => {
   
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading]=useState(false);
  
  return (
     <Modal
      width='30vw'
      title={"Reset Password"}
      open={open}
      onCancel={()=>{setOpen(false)}}
      onOk={()=>{
        setOpen(false);  
      }}
      footer={false}
      >
        <form className='flex flex-col' onSubmit={(e)=>{
            e.preventDefault();
            setLoading(true);
            const formData=new FormData(e.currentTarget);
            const email=formData.get('email') as string;
            const password=formData.get('password') as string;
           axios.patch('/api/auth/resetPassword',{email, password}).then(res=>{
            if(res){
                Notification.success(res.data.message);
                setOpen(false);
                 signOut({ callbackUrl: "/" })
            }
           }).catch(error=>{
            ErrorMessage(error);
           }).finally(()=>{
            setLoading(false);
           })
        }}>
            <div className='text-gray-800 flex flex-col gap-3 mb-10'>
            <label>Email ID</label>
            <input type="text" name='email' defaultValue={email} placeholder='Enter the Email ID' required className='text-gray-800 border-2 bg-white border-gray-400 rounded-md px-5 py-2' />
             </div>
             <div className='text-gray-800 flex flex-col gap-3 mb-10'>
               <label>New Password</label>
             <div className={`${classes.passwordWrapper}  border-2 border-gray-400`}>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                id="password"
                required
                placeholder="Enter password"
                className='text-gray-800 rounded-md px-5 py-2 bg-white border-0 w-full'
              />

              <span
                className={classes.eyeIcon}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEye className='text-gray-700' size={30}/> : <FaEyeSlash className='text-gray-700' size={30}/>}
              </span>
            </div>
            </div>
            <button type="submit" disabled={loading} className={`${classes.button_confrim} hover:scale-105 transition`}>
            {loading?'Saving...':'Save'}
          </button>
        </form>
      </Modal>
  )
}

export default ResetPasswordModel
'use client'
import React, { FormEvent, useState } from 'react'
import classes from './style.module.css';
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';
import { ErrorMessage } from '../../../utility/errorMessage';
import Notification from '../../../components/Notification/Notifcation';
import { instituteInfo } from '../../../constant';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
export default function LoginPage() {
  const router=useRouter();
  const [loading, setLoading]=useState(false);
   const [showPassword, setShowPassword] = useState(false);
   
  return (
    <div className={classes.container}>
         <section className={classes.loginCardWrapper}>
        <span className={classes.title}>
          Sign in to <span>{instituteInfo.name}</span> <span>!</span>
        </span>
        <small className={classes.sub_heading}>
          Sign in using your Username.
        </small>
        <form
        action={''}
          onSubmit={async(e:FormEvent<HTMLFormElement>) => {
            e.preventDefault();
            const form = e.currentTarget;
            const formData = new FormData(form);
            const username = formData.get("username") as string;
            const password = formData.get("password") as string;
            const params = { username, password };
            setLoading(true);
            try {
               const res=await signIn('credentials',{
                ...params,
                redirect:false,
              });
              setLoading(false);
              if(res?.error){
                ErrorMessage(res?.error);
                return;
              }
              if(res)            
               router.push("/dashboard"); 
              } catch (error) {
                ErrorMessage(error);
                setLoading(false);
              }               
          }}
          className={classes.form}
        >
          <div className={classes.form_group}>
            <label htmlFor="username" className={classes.form_label}>
              USER NAME
            </label>
            <input
              type="text"
              name="username"
              id="username"
              required
              placeholder="Enter Username"
            />
          </div>

           <div className={classes.form_group}>
            <label htmlFor="password" className={classes.form_label}>
              PASSWORD
            </label>

            <div className={classes.passwordWrapper}>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                id="password"
                required
                placeholder="Enter password"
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
            {loading?'CONFIRMING...':'CONFIRM'}
          </button>
        </form>
      </section>
    </div>
  )
}


import React from 'react'
import './Header.css';
import { authOptions } from '../../app/api/auth/[...nextauth]/authOptions';
import { getServerSession } from 'next-auth';
import { FaHome, FaNewspaper, FaStar, FaUserGraduate } from "react-icons/fa"; 
import './Header.css';
import Image from 'next/image';
import { FaInfoCircle } from "react-icons/fa";
import { FaPhone, FaEnvelope, FaComments } from "react-icons/fa";
import AdmissionButtion from './AdmissionButton';
import SignoutButton from './SignoutButton';
import NavButton from './NavButton';
import { instituteInfo } from './../../constant';
import MobileMenu from './MobileMenu';
import NavModelPublic from './NavModelPublic';
import UserInfo from './UserInfo';


 const links=[
      {
        title:"Home",
        id:'home',
        icon:<FaHome size={20}/>
      },
       {
        title:"About",
        id:'about',
        icon:<FaInfoCircle size={20}/>
      },
       {
        title:"Contact",
        id:'contact',
        icon:<FaComments size={20}/>
      },
      {
          title:"News",
          id:'news',
          icon:<FaNewspaper size={20}/>
      },
      {
          title:"Our Toppers",
          id:'toppers',
          icon:<FaUserGraduate size={20}/>
      },
      {
          title:"Why Us",
          id:'why_aqsa',
          icon:<FaStar size={20}/>
      },
    ]

export default async function Header() {
   const user = await getServerSession(authOptions);
   const data:{email:string, name:string}=user?.user as {email:string, name:string};

  return (
     <div className='relative z-20 flex min-h-[72px] w-full items-center bg-[#123b63] px-4 text-white shadow-lg md:px-8'>
          <div className='mx-auto flex w-full max-w-[1440px] items-center'>
            {data?.name?
            <div className='flex items-center gap-4'>
              <MobileMenu/>            
              <div className='relative w-8 h-8 md:w-10 md:h-10'>
              <Image src={instituteInfo.logo} alt="aqsa_logo" fill={true} sizes='10'  className='rounded-full'/>
              </div>
            <span className='text-2xl hidden md:block'>Welcome to {instituteInfo.name}!</span>
            </div>
            :
            <>
             <MobileMenu/> 
              <div className='hidden items-center gap-5 text-blue-100 lg:flex'>
               {links?.map(item=><NavButton
               key={item.id}
              data={item}
               />)}
             
             </div>
            <NavModelPublic>
                <div className='flex flex-col gap-8 text-blue-800'>
               {links?.map(item=><NavButton
               key={item.id}
              data={item}
               />)}
             
             </div>

            </NavModelPublic>
            </>
           
           
            }        
            {data?.name? 
            <UserInfo name={data.name} email={data?.email}/>
            :
            <>
            <div className='ml-auto mr-2 flex flex-col items-end gap-2 sm:flex-row sm:items-center sm:gap-4 md:mr-4'> 
                <div className='flex items-center gap-2 text-amber-200'>
                  <FaPhone size={16} />
                  <h3 className="whitespace-nowrap text-xs font-medium sm:text-sm">{instituteInfo.phone}</h3>  
                </div>
                <div className='hidden items-center gap-2 text-blue-100 xl:flex'>
                  <FaEnvelope size={16}/>
                <h3 className="text-sm">{instituteInfo.email}</h3> 
                </div>        
                <div className='hidden sm:block'>
                  <AdmissionButtion/>
                </div>
            </div>
             <div className='block sm:hidden'>
                 <AdmissionButtion/>
              </div>
            </>
           
            }
          </div>
          
        </div>
  )
}

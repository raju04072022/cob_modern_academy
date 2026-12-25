
import React from 'react'
import { FaUserGraduate, FaUser, FaChalkboardTeacher, FaUserCheck, FaExclamationCircle,
     FaCalendarAlt, FaBook, FaBell} from "react-icons/fa";
import MobileNavModel from './MobileNavModel';
import { NavLink } from '@/types';
import NavItem from './NavItem';

const navLinks:NavLink[]=[
    {
        id:1, title:"Dashboard",url:"/dashboard",
        icon:<FaBook size={20}/>
    },
    {
        id:1, title:"Student",url:"/student",
        icon:<FaBook size={20}/>
    },
    {
        id:2, title:"Teacher",url:"/teacher",
         icon:<FaChalkboardTeacher size={20}/>
    }
    // ,{
    //     id:3, title:"Staff",url:"/stuff",
    //      icon:<FaUserTie size={20}/>
    // }
    ,
     {
        id:4, title:"Managing User",url:"/managingUser",
         icon:<FaUser size={20}/>
    },
    {
        id:5, title:"Candidates",url:"/candidate",
         icon:<FaUserCheck  size={20}/>
    },
    {
        id:6, title:"Notice",url:"/notice",
         icon:<FaExclamationCircle size={20}/>
    },
    {
        id:7, title:"Events",url:"/events",
         icon:<FaCalendarAlt size={20}/>
    },
    {
        id:8, title:"Toppers",url:"/toppers",
         icon:<FaUserGraduate size={20}/>
    }
    ,
    {
        id:9, title: "Notification",url:"/notification",
         icon:<FaBell size={20}/>
    },
];

export const Sider = () => {

  return (
    <>
    <div className='md:hidden'>
        <MobileNavModel>
            <div className='md:hidden flex-col h-full'>
                <div className='flex flex-col gap-4'>
                {navLinks?.map((item)=>{
                    return(
                        <NavItem data={item} key={item.id}/>
                    )
                })}
                </div>
           </div>
        </MobileNavModel>
      </div>
      <div className='hidden md:flex flex-col w-1/6 bg-slate-700 h-full p-6 '>
            <div className='flex flex-col gap-5'>
            {navLinks?.map((item)=>{
                return(
                    <NavItem data={item} key={item.id}/>
                )
            })}
            </div>
      </div>
    </>
  )
}




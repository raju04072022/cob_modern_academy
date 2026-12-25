'use client'
import { useNavStore } from '@/store/navStore'
import { NavLink } from '@/types'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'

const NavItem=({data}:{data:NavLink})=>{
    const pathName=usePathname();
    const isActive=pathName.includes(data.url);
    const {setIsModelOpen}=useNavStore();
    return(
        <Link href={data.url} prefetch 
        onClick={()=>setIsModelOpen(false)}
        className={` flex items-center gap-2 text-sm md:text-base ${isActive?'bg-blue-800':'bg-gray-800'} px-5 py-2 rounded-md text-white`}
        >
        {data.icon}
        {data.title}
        </Link>
    )
}

export default NavItem;
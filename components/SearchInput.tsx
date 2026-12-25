
'use client'
import React from 'react'
import { usePathname, useSearchParams, useRouter } from 'next/navigation';

export function useDebounce(callback:(val:string)=>void, delay:number){
  let timer:ReturnType<typeof setTimeout>;
  return (val:string)=>{
    clearTimeout(timer);
    timer=setTimeout(()=>{
      callback(val);
    }, delay)
  }
}

export const SearchInput = () => {
  const searchParams=useSearchParams();
  const pathname=usePathname();
  const {replace}=useRouter();
  const handleSeach=useDebounce((searchKey:string)=>{
      const params=new URLSearchParams(searchParams);
      if(searchKey){
        params.set('search', searchKey);
      }
      else{
        params.delete('search');
      }
      replace (`${pathname}?${params.toString()}`);
  }, 500)

  return ( 
    <div className="relative w-full md:w-[20vw]">
        <div className="absolute inset-y-0 start-0 flex items-center ps-2 pointer-events-none">
            <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"/>
            </svg>
        </div>
        <input type="search" defaultValue={searchParams.get('search')?.toString()}  onChange={(e:React.ChangeEvent<HTMLInputElement>)=>{handleSeach(e.target.value)}} id="default-search" className="block w-full p-2.5 ps-10 text-sm text-white border border-gray-300 rounded-lg bg-gray-800 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-100 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Search..." required />
    </div>
  )
}

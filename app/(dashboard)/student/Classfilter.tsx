'use client'
import { classOptions } from '@/constant';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
export default function ClassFIlter(){
      const [selectClass, setSelectClass]=useState('All');

      const searchParam=useSearchParams();
      const pathname=usePathname();
      const {replace}=useRouter();

      const handlleFilter=(val:string)=>{
        const params=new URLSearchParams(searchParam);
        if(val){
            params.set('filter', val);
        }
        else{

            params.delete('filter');
        }
        replace(`${pathname}?${params}`);
      }
    return(
        <>
         <label className="text-gray-400 font-semibold ml-3" htmlFor="phone">Class:</label>
                    <select required name="gender"
                    defaultValue={'All'}
                    onChange={(e)=>{
                      const val=e.target.value;
                     handlleFilter(val);
                    }}
                    className="text-gray-300 border border-gray-300 px-5 py-2.5">
                        {classOptions?.map(item=>(
                            <option key={item}  className="text-black" value={item==='Select'?'':item}>{item}</option>
                        ))}
                    </select>
        </>

    )
}
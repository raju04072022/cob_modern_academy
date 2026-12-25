import React from 'react'
import { Title } from '../Title'


import Image from 'next/image';
interface TeacherDTO{
  name:string,
  gender:string,
  email:string,
  phone:string,
  monthly_salary:string,
  due_salary:number,
  _id:string,
  address?:string,
  profileImage?:string,
  qualification?:string,
}

const OurTeachers = async() => {
    let teacherInfo:TeacherDTO[]=[];
  
     
   const baseUrl = process.env.NEXTAUTH_URL||"http://localhost:3000";
    try {
  const res = await fetch(`${baseUrl}/api/teacher`, { cache: "no-store" });

  if (!res.ok) {
    return <div>Failed to load Teacher.</div>;
  }

  teacherInfo = await res.json();

  if (!Array.isArray(teacherInfo)) {
    return <div>No Teachers found.</div>;
  }

} catch (error) {
  console.log("error", error);
  return <div>Something went wrong!</div>;
}
 if(teacherInfo.length===0){
    return null;
  }
  return (
    <section className='mx-auto mt-14 w-full max-w-[1440px] px-5 md:mt-24 md:px-10 lg:px-16'>
        <Title>OUR TEACHERS</Title>
        <div className='mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:mt-9 md:gap-6'>
            {teacherInfo?.map(item=>{
                return(
                    <article key={item.name} className='rounded-2xl border border-slate-200 bg-white p-3 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg sm:p-4 md:p-5' >
                        <div className='relative mb-3 h-40 overflow-hidden rounded-xl bg-slate-100 sm:h-56 md:mb-5 md:h-[300px]'>
                        <Image src={item?.profileImage||'/user_icon.png'} alt={item.name}
                        fill={true}
                        sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 25vw"
                        className='rounded-xl object-cover'
                        unoptimized
                        />
                         </div>
                         <h3 className='text-sm font-semibold text-slate-800 sm:text-base md:text-lg'>{item.name}</h3>
                         <p className='mt-1 text-xs text-slate-500 sm:text-sm'>{item?.qualification??'Graduate'}</p>
                    </article>
                )
            })}
        </div>
    </section>
  )
}

export default OurTeachers
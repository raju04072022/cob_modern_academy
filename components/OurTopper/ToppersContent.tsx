import Image from "next/image";
import { Title } from "../Title";
type TopperDTO={
  image:string,
  marks:string,
  _id:string,
  name:string,
  class:string,
}
export default function ToppersContent({toppersData}:{toppersData:TopperDTO[]}){
    return(
         <section className='mx-auto mt-14 flex h-max w-full max-w-[1440px] flex-col gap-6 px-5 md:mt-24 md:gap-9 md:px-10 lg:px-16' id="toppers">
       <Title>OUR TOPPERS</Title>
      <div className='grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 md:gap-6'>
        {toppersData?.map((item:TopperDTO)=>(
          <div className={`topper-card-in flex flex-col items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg sm:p-5`} key={item._id} >
            <div className='relative h-24 w-24 overflow-hidden rounded-full border-4 border-amber-100 bg-slate-100 sm:h-32 sm:w-32'>
              {item.image && <Image
                className='object-cover'
                alt={item.name}
                src={item.image}
                fill={true}
                sizes="(max-width: 640px) 96px, 128px"
                unoptimized
              />}
            </div>
            <div className='flex flex-col items-center gap-2'>
            <div className='flex flex-wrap items-center justify-center gap-2 text-sm font-medium text-slate-800' >
            <h3 className="font-semibold">{item.name}</h3>
            <span className='h-1.5 w-1.5 rounded-full bg-emerald-500'></span>
            <p>Class {item.class}</p>
            </div>
            <p className='text-sm font-bold text-sky-800'>{item.marks}</p>
            </div>
          </div>
        ))}

      </div>
     
    </section>
    )
}
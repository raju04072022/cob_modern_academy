
import Image from "next/image"
import Carousel from "../Carousel/Carousel"
import Link from "next/link"
import  './Home.css'
import { FaMapMarkerAlt  } from "react-icons/fa";
import { instituteInfo } from "./../../constant"

const banners=[
     {
          img:'/banner1.jpeg',
          alt:"An Noor Model Mission"
    },
    {
          img:'/banner7.jpeg',
          alt:"An Noor Model Mission"
    },
    {
        img:'/banner2.jpeg',
         alt:"An Noor Model Mission"
    },
    {
          img:'/banner3.jpeg',
           alt:"An Noor Model Mission"
    }
    ,
    {
          img:'/banner4.jpeg',
           alt:"An Noor Model Mission"
    },
    {
          img:'/banner5.jpeg',
           alt:"An Noor Model Mission"
    },
    {
          img:'/banner6.jpeg',
           alt:"An Noor Model Mission"
    },
   
    
];


export const BannerHome=()=>{
     const text = `🎓 Admission Open at ${instituteInfo.name} – Secure your child’s future with excellence in education. Apply Today!`;
    return(
        <div className="relative flex h-[560px] w-full flex-col overflow-hidden md:h-[min(82vh,820px)]" id="home">
               <Carousel
               isHover={false}
               dataLength={banners?.length}
               RenderedItem={banners?.map((item)=>{
                    return(
                        <div className='relative min-w-full h-full shrink-0' key={item.img}
                        >            
                                <Image src={item.img} fill alt={item.alt} sizes="100vw" priority={item.img === "/banner1.jpeg"} className="object-cover"
                                // className="object-fill"                     
                                />
                        </div>
                    )
                })}
               />
                <div className='absolute w-full h-full'>   
                    <div className='relative z-10 h-full w-full home-banner-container px-5 pb-24 pt-7 sm:px-8 md:px-14 md:pb-28 md:pt-12'>
                        <div className='flex items-start gap-4 md:items-center md:gap-5'>
                            <div className='relative h-12 w-12 shrink-0 rounded-full border border-white/70 bg-white/10 shadow-lg sm:h-16 sm:w-16'  >
                                    <Image src={instituteInfo.logo} alt="aqsa_logo"  fill  className='rounded-full'/>
                            </div>
                            <div className='flex min-w-0 flex-col gap-1 text-white'>
                                <h1 className='text-xl font-semibold leading-tight drop-shadow-md sm:text-3xl md:text-4xl'>{instituteInfo.name}</h1>
                                <small className='text-xs tracking-wide text-white/85 sm:text-sm'> {instituteInfo.suit}</small>
                            </div>

                            <div className="ml-auto hidden max-w-sm flex-col gap-2 self-center rounded-2xl border border-white/20 bg-slate-950/30 p-5 text-white shadow-lg backdrop-blur-md md:flex">
                                <div className="flex items-center gap-3">
                                    <FaMapMarkerAlt size={22} className="text-amber-300"/>
                                     <span className="text-lg font-semibold text-amber-200"
                                     >Location:</span>
                                </div>                              
                                <span className="text-sm leading-6 text-white/90"
                                >{instituteInfo.location}</span>
                                
                                <Link className="w-fit font-medium text-sky-200 underline decoration-dotted underline-offset-4 transition hover:text-white"
                                 href='https://maps.app.goo.gl/ksV63FyZ7WaotwxA6'>View Map</Link>
                            </div>

                        </div>
                          <div className="marquee-container">
                                <div className="marquee-track">
                                    <span className="marquee-text text-base sm:text-lg">{text}</span>
                                    <span className="marquee-text text-base sm:text-lg">{text}</span>
                                </div>
                          </div>
                        </div>
                </div>
        </div>       
    )
}
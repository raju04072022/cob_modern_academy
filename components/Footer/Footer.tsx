
import React from 'react'
import LoginButton from './LoginButton';
import { instituteInfo } from './../../constant';
import Image from 'next/image';
import { FaEnvelope, FaFacebook, FaGlobe, FaInstagram, FaMapMarkerAlt, FaPhone, FaYoutube } from 'react-icons/fa';


export default function Footer() {
 
  return (
    <>
     <footer className='flex h-max flex-col gap-12 bg-[#102d46] px-5 py-12 text-white sm:px-8 md:gap-16 md:px-12 md:py-16'>
      <div className='mx-auto flex w-full max-w-[1280px] flex-col items-start justify-between gap-10 md:flex-row md:gap-14'>
        <div className='md:w-1/3 flex flex-col gap-3'>
          <div className='flex gap-3 items-center '>
            <Image src={instituteInfo.logo} alt="Logo" width={30} height={30} className='rounded-full'/>
            <h2 className='text-lg'>{instituteInfo.name.toUpperCase()}</h2>
          </div>
          <p className="text-sm leading-7 text-slate-300">{instituteInfo.name} is a dedicated educational organization committed to empowering students through quality education and strong moral values. The institution focuses on academic excellence, discipline, and holistic development. With the guidance of experienced educators, it strives to nurture responsible, confident, and socially aware individuals for a brighter future.
            </p>
            <div className='flex items-center gap-4'>

            <a aria-label="Facebook" href={instituteInfo.facebookURL} className="text-sky-300 transition hover:-translate-y-0.5 hover:text-white">
               <FaFacebook size={25} />
            </a>
            <a aria-label="YouTube" href={instituteInfo.websiteURL} className="text-sky-300 transition hover:-translate-y-0.5 hover:text-white">
              <FaYoutube size={25}/>
            </a>
             <a aria-label="Instagram" href={instituteInfo.websiteURL} className="text-sky-300 transition hover:-translate-y-0.5 hover:text-white">
              <FaInstagram size={25}/>
            </a>
              
               
            </div>
           
        </div>
          <div className='flex flex-col gap-5 md:min-w-64'>
            <h2 className='text-lg font-semibold text-amber-200'>Contact Us</h2>
            <div className='flex items-center gap-3'>
              <FaPhone/>
              <p className="text-sm text-slate-300">{instituteInfo.phone}</p>
            </div>
            <div className='flex items-center gap-3'>
              <FaEnvelope/>
              <p className="text-sm text-slate-300">{instituteInfo.email}</p>
            </div>
            <div className='flex items-center gap-3'>
              <FaMapMarkerAlt/>
              <p className="text-sm text-slate-300">{instituteInfo.location}</p>
            </div>
             <div className='flex items-center gap-3'>
              <FaGlobe/>
              <p className="text-sm text-slate-300">{instituteInfo.websiteURL}</p>
            </div>
           
          </div>
          <LoginButton/>
      </div>
    </footer>
    <div className='flex flex-col items-center justify-center gap-4 border-t border-white/10 bg-[#0b2238] p-5 sm:flex-row sm:gap-6'>
      <p className='text-sm text-slate-300' >All Right Reserved © 2026</p>
       <a href='https://aqsatech.in/' className='text-sky-200 underline underline-offset-4 transition hover:text-white'>
      <div className='mx-auto flex w-max items-center gap-3 self-center text-sm'>
      <Image src='/aqsa_tech_logo.png' alt="Aqsa Tech log" width={30} height={40} className='rounded-full'/>
      Developped & Powered by - <span className='font-semibold text-white'>Aqsa Tech</span> 
      </div>
      </a>
    </div>
    
    </>
  )
}

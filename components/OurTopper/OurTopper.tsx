

import React from 'react'

import { ToppersClient } from './TopperClient';

export const OurTopper = async() => {
  // const resp=await fetch(`${process.env.NEXTAUTH_URL}/api/topper`)
  // const toppersData=await resp.json();

   const baseUrl =process.env.NEXTAUTH_URL||"http://localhost:3000";
    let toppersData=[]
    try {
  const res = await fetch(`${baseUrl}/api/topper`, { cache: "no-store" });

  if (!res.ok) {
    return <div>Failed to load notices.</div>;
  }

  toppersData = await res.json();

  if (!Array.isArray(toppersData)) {
    return <div>No notices found.</div>;
  }

} catch (error) {
  console.log("error", error);
  return <div>Something went wrong!</div>;
}

if(toppersData.length===0){
  return null;
}

  return (
   <ToppersClient toppersData={toppersData}/>
  )
}


import React from "react";
import { instituteInfo } from "../../constant";
import { dateMonthString } from "../../utility/dateToMonth";
import { usePaymentContext } from "@/Context/PaymentContent";
import { PaymentDTO } from "@/types";
type Props= {
     data:PaymentDTO[],
    }
export function HiddenInvoice({ data }: 
   Props) {
    const {personalInfo}=usePaymentContext();
    const receiptInfo=data[0];
  return (
    <div
    style={{
    position: "absolute",
    top: "-9999px", 
    width: '216mm',
    height:'152mm',
    padding:'1rem'
}} id='pdf-content' className="text-black flex flex-col"  >
  <div className="border-2 text-sm" style={{borderColor:'#1C1145', height:630}}>
         <div style={{color:"#1C1145"}} className="font-bold">
          <div className="flex gap-10 px-5 items-center justify-between">
            <div className="flex gap-3 items-center" style={{display:"flex", alignItems:"center"}}>
               <img
                src={instituteInfo.logo}
                alt={instituteInfo.name}
                width={50}
                height={50}
                style={{ objectFit: "contain" }}
                className="rounded-full mt-3"
              /> 
              <div className="flex flex-col">                         
                  <h1 className="text-lg">{instituteInfo.name?.toUpperCase()}</h1>
                  <p className="text-xs">{instituteInfo.suit}</p>
              </div>  
            </div>

            <div>
              <p>Mob: <span>{instituteInfo.phone}</span></p>
              <p>Website: <span style={{color:"darkBlue"}}>{instituteInfo.websiteURL.split('//')[1]}</span></p>
            </div>
          </div>
          <div className="flex justify-between items-center mb-3 px-5">
          <p className="text-sm"><span>ADDRESS:</span> {instituteInfo.location?.toUpperCase()}</p>
          
          <p className="text-sm">{personalInfo?.student_code?`STUDENT CODE: ${receiptInfo?.student_code||personalInfo?.student_code}, `:''}&nbsp;&nbsp; RECEIPT NO: <span>{receiptInfo?.receipt_no}</span></p>
          </div>
          </div>
          <hr className="h-0.3 w-full mb-7" style={{background:'#1C1145',}}/>
          <h1 className="text-xl mx-auto border-b pb-2 font-bold w-max align-middle" style={{color:'#1C1145', borderColor:'#1C1145'}}>MONTHLY {personalInfo?.phone?"SALARY":"FEES"} RECEIPT</h1>
          <div className="px-10 py-5 flex flex-col gap-3">
            <div className="flex gap-5">
              <p className="whitespace-nowrap">{personalInfo?.phone?"Name of the Teacher":"Name of the Student"}</p>
              <p className="border-b-2 pb-1 border-dotted w-full">{personalInfo?.name}</p>
            </div>
            
            
            <div className="flex gap-5">
                  <p className="whitespace-nowrap">{personalInfo?.phone?"Phone":"Class/Course"}</p>
                  <p className="border-b-2 pb-1 border-dotted w-full">{personalInfo?.phone?personalInfo?.phone:personalInfo?.class}</p>
            </div>
           
             <div className="flex gap-10 items-center">
                <div className="flex gap-5 w-1/2">
                  <p className="whitespace-nowrap">{personalInfo?.phone?"Address":"Roll No."} </p>
                  <p className="border-b-2 pb-1 border-dotted w-full">{personalInfo?.phone?personalInfo?.address:personalInfo?.roll_no}</p>
                </div>
                <div className="flex gap-5 w-1/2">
                <p className="whitespace-nowrap">Year</p>
                <p className="border-b-2 pb-1 border-dotted w-full">{receiptInfo?.pay_month?dateMonthString(receiptInfo?.pay_month).split(',')[1]:''}</p>
                </div>
            </div>
            <div className="flex gap-10 items-center">
              <div className={`flex gap-5 ${personalInfo?.phone?'w-1/2':'w-full'}`}>
                <p className="whitespace-nowrap">{personalInfo?.phone?"Monthly Salary":"Gaurdian's Name"}</p>
                <p className="border-b-2 pb-1 border-dotted w-full">{personalInfo?.phone?receiptInfo?.monthly_fees:personalInfo?.father_name}</p>
              </div>
              {personalInfo?.phone&&<div className="flex gap-5 w-1/2">
                <p className="whitespace-nowrap">Layoff Amount</p>
                <p className="border-b-2 pb-1 border-dotted w-full">{receiptInfo?.layoff_amount||0}</p>
              </div>}
            </div>
            <div className="flex gap-10 items-center">
                <div className={`flex gap-5 ${personalInfo?.student_code?'w-1/2':'w-full'}`}>
                  <p className="whitespace-nowrap">Received Rs.</p>
                  <p className="border-b-2 pb-1 border-dotted w-full">{receiptInfo?.paid_amount}</p>
                </div>
                {personalInfo?.student_code&&<div className="flex gap-5 w-1/2">
                    <p className="whitespace-nowrap">By</p>
                    <p className="border-b-2 pb-1 border-dotted w-full">{receiptInfo?.received_by}</p>
                </div>}
            </div>
              <div className="flex gap-10 items-center w-full">
                  <div className="flex gap-5 w-1/3">
                      <p className="whitespace-nowrap">in the Month of</p>
                      <p className="border-b-2 pb-1 border-dotted w-full">{receiptInfo?.pay_month?dateMonthString(receiptInfo?.pay_month).split(',')[0]:''}</p>
                  </div>
                  <div className="flex gap-5 w-2/3 flex-1">
                      <p className="whitespace-nowrap">Total balance due as of today</p>
                      <p className="border-b-2 pb-1 border-dotted flex-1">{receiptInfo?.due_fees}</p>
                  </div>
            </div>
             <div className="flex gap-10 items-center mt-10">
                <div className="flex gap-5 w-1/2">
                  <p className="whitespace-nowrap">Date</p>
                  <p className="border-b-2 pb-1 border-dotted w-full">{receiptInfo?.pay_date}</p>
                </div>
                <div className="flex gap-5 w-1/2 justify-center">
                <p className="whitespace-nowrap">Authorized Signatory</p>
                </div>
            </div>   
          </div>
    </div>
  </div>
  );
}
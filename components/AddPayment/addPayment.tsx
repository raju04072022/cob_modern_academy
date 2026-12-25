
import React, { FormEvent, useEffect, useRef, useState } from "react";
import { Button } from "../../components/Button";
import { usePaymentContext } from "../../Context/PaymentContent";
const Modal=React.lazy(()=>import("../../components/modal/Modal"));

type PaymentDTO={
    _id?:string,
    pay_month:string,
    monthly_fees:string,
    paid_amount:string,
    due_fees:string,
    pay_date:string,
    received_by:string,
    additional_fees?:string,
    additional_fees_description?:string,
    prevMonthDue?:number,
    layoff_amount?:string,
    payment_id?:string,
    payment_mode?:string, 
}
type Props={
  allPayMonths?:string[],
    open:boolean,
    type:string,
    paymentType:string,
    username?:string,
    totalDues?:number,
    setOpen:(val:boolean)=>void,
    editParam:PaymentDTO|null,
    handleSubmit:(e: FormEvent<HTMLFormElement>) => Promise<void>
}

export default function AddPayment({
    open,
    type,
    setOpen,
    editParam,
    username='',
    totalDues,
    handleSubmit,
    paymentType='',
    allPayMonths
}:Props
){
  const {monthly_fees}=usePaymentContext();
  const [fees, setFees]=useState({
    paid_amount:0,
    additional:0,
    due:0,
  })
  const [dueAmount, setDue]=useState(0);
  const [payMonth, setPayMonth]=useState(new Date().toISOString().slice(0, 7));
  const [paymentMode, setPaymentMode]=useState('Cash');
  const [layoffAmount, setLayoff]=useState('');
  const newMonth=!allPayMonths?.includes(payMonth);
  useEffect(()=>{
    setDue( Number(type==="edit"?(!newMonth?(monthly_fees??0):0)+(editParam?.prevMonthDue??0)+Number(editParam?.additional_fees??0)-Number(editParam?.paid_amount??0):!newMonth?(totalDues??0):((monthly_fees??0)+(totalDues??0))))
    setFees(prev=>({...prev, additional:Number(editParam?.additional_fees??0), paid_amount:Number(editParam?.paid_amount??0)}))
  },[editParam?.due_fees, editParam?.additional_fees, editParam?.paid_amount]);

  return(
    <>
     <Modal
      width='40vw'
      title={type==='edit'?'Edit Payment':"Add Payment"}
      open={open}
      onCancel={()=>{setOpen(false)}}
      onOk={()=>{
        setOpen(false);  
      }}
      footer={false}
      >
       <div className="flex flex-col gap-10 ">
            <form className="flex flex-col gap-8" onSubmit={handleSubmit}
           
            >
                <div className="flex flex-col gap-3">
                    <label className="text-gray-700" htmlFor="pay_month">Pay Month</label>
                    <input required name="pay_month"
                     defaultValue={type === 'edit' ? editParam?.pay_month : new Date().toISOString().slice(0, 7) }
                     onChange={(e)=>{
                      setPayMonth(e.target.value);
                     }}
                     type="month"  placeholder="Enter name" className="text-gray-700 border border-gray-500 px-5 py-2"/>
                </div>
                <div className="flex flex-col gap-3">
                    <label className="text-gray-700" htmlFor="monthly_fees">Monthly Fees</label>
                    <input required name="monthly_fees"
                     readOnly
                     defaultValue={type === 'edit' ? editParam?.monthly_fees: monthly_fees}
                     type="string" placeholder="Enter monthly fees" className="text-gray-700 border border-gray-500 px-5 py-2"/>
                </div>
                
                  
                    <div className="flex flex-col gap-3">
                      <label className="text-gray-700" htmlFor="additional_fees">
                        Additional Fees
                      </label>
                      <input
                        name="additional_fees"
                        defaultValue={type === "edit" ? editParam?.additional_fees : ''}
                        type="string"
                        placeholder="Enter additional fees"
                        className="text-gray-700 border border-gray-500 px-5 py-2"
                        onChange={(e)=>{
                          let temp=type==='edit'? Number(!newMonth?(monthly_fees??0):0)+Number(e.target.value)+(editParam?.prevMonthDue??0)-fees.paid_amount-Number(layoffAmount):!newMonth?Number(e.target.value)+(totalDues??0)-fees.paid_amount-Number(layoffAmount):(monthly_fees??0)+Number(e.target.value)+(totalDues??0)-fees.paid_amount-Number(layoffAmount);
                          setDue(temp);
                          setFees(prev=>({...prev,additional:Number(e.target.value)}));                       
                        }}
                      />
                    </div>

                    <div className="flex flex-col gap-3">
                      <label className="text-gray-700" htmlFor="additional_fees_description">
                       Additional Fee Description
                      </label>
                      <input
                        name="additional_fees_description"
                        defaultValue={type === "edit" ? editParam?.additional_fees_description : ""}
                        type="text"
                        placeholder="Enter additional fees description"
                        className="text-gray-700 border border-gray-500 px-5 py-2"
                      />
                    </div>
                  
                
                <div className="flex flex-col gap-3">
                    <label className="text-gray-700"  htmlFor="paid_amount">Paid Amount</label>
                    <input required name="paid_amount"
                     onChange={(e)=>{
                      const total=type==='edit'? Number(!newMonth?(monthly_fees??0):0)+fees.additional+Number(editParam?.prevMonthDue??0)-Number(layoffAmount)-Number(e.target.value??0):!newMonth?Number(totalDues??0)+Number(fees.additional)-Number(layoffAmount)-Number(e.target.value??0):Number(monthly_fees??0)+Number(totalDues??0)+Number(fees.additional)-Number(layoffAmount)-Number(e.target.value??0);
                        setDue(total);
                         setFees(prev=>({...prev,paid_amount:Number(e.target.value)}));                       
                     }}
                     defaultValue={type === 'edit' ? editParam?.paid_amount : ''}
                     type="string" placeholder="Enter Paid Amount" className="text-gray-700 border border-gray-500 px-5 py-2"/>
                </div>
                 {paymentType!=='student'&&<div className="flex flex-col gap-3">
                    <label className="text-gray-700"  htmlFor="layoff_amount">Layoff Amount</label>
                    <input required name="layoff_amount"
                    onChange={(e)=>{
                      setLayoff(e.target.value);
                      const total=!newMonth?Number(totalDues??0)+Number(fees.additional)-Number(fees.paid_amount)-Number(e.target.value??0):Number(monthly_fees??0)+Number(totalDues??0)+Number(fees.additional)-Number(fees.paid_amount)-Number(e.target.value??0);
                      setDue(total);
                      
                    }}
                     defaultValue={type === 'edit' ? editParam?.layoff_amount : ''}
                     type="string" placeholder="Enter layoff Amount" className="text-gray-700 border border-gray-500 px-5 py-2"/>
                </div>}
                 <div className="flex flex-col gap-3">
                    <label className="text-gray-700" htmlFor="payment_mode">Transaction Mode</label>
                    <select name="payment_mode"
                    onChange={(e)=>{
                      setPaymentMode(e.target.value);
                    }}
                     defaultValue={type === 'edit' ? editParam?.payment_mode : 'Cash'}
                     className="text-gray-700 border border-gray-500 px-5 py-2">
                        {['Select','Cash','Online']?.map(item=>(
                            <option key={item} value={item==='Select'?'':item}>{item}</option>
                        ))}
                    </select>
                    
                </div>
                 {paymentMode==='Online'&&<div className="flex flex-col gap-3">
                    <label className="text-gray-700" htmlFor="payment_id">Payment ID</label>
                     <input required name="payment_id"
                      defaultValue={type === 'edit' ? editParam?.payment_id : ''}
                      type="string" placeholder="Enter Payment Id" className="text-gray-700 border border-gray-500 px-5 py-2"/>                  
                </div>}
                <div className="flex flex-col gap-3">
                    <label className="text-gray-700" htmlFor="due_fees">Due Fees</label>
                     <input required name="due_fees"
                      value={dueAmount??''}
                      readOnly
                      type="string" placeholder="Enter Due Fees" className="text-gray-700 border border-gray-500 px-5 py-2"/>
                    
                </div>
                 {paymentType==='student'&&username&&<div className="flex flex-col gap-3">
                    <label className="text-gray-700" htmlFor="received_by">Receiver</label>
                     <input required name="received_by"
                     readOnly
                     defaultValue={username}
                     type="text" placeholder="Enter the Receiver" className="text-gray-700 bg-gray-200 border border-gray-500 px-5 py-2"/>
                     
                </div>}
                <div className="flex flex-col gap-3">
                    <label className="text-gray-700" htmlFor="pay_date">Pay Date</label>
                    <input required name="pay_date"
                     defaultValue={type === 'edit' ? editParam?.pay_date : new Date().toISOString().slice(0, 10)}
                     type="date" placeholder="Selet date" className="text-gray-700 border border-gray-500 px-5 py-2"/>
                </div>
                
                <div className="flex justify-center gap-5 item-center">
                    <button className="bg-blue-600 px-5 py-2 text-white transition hover:scale-105 cursor-pointer rounded-md">{type==='edit'?'Save':'Submit'}</button>
                    <Button type="secondary" title="Cancel" onClick={()=>setOpen(false)}/>
                </div>             
            </form>          
        </div>
      </Modal>
    </>
  )
}

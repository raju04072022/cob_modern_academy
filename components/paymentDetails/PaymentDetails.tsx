import axios from "axios";
import React, { FormEvent, useCallback, useEffect, useState } from "react";
import { Button, DeleteButton } from "../../components/Button";
import Notification from "../Notification/Notifcation";
import Loader from "../Loader/Loader";
import { HiddenInvoice } from "./downloadTemplate";
import CheckBox from "../Checkbox/Checkbox";
import { dateMonthString } from "../../utility/dateToMonth";
import { ConfirmModal } from "../confirmModal/ConfirmModal";
import { ErrorMessage } from "../../utility/errorMessage";
import { SessionProvider, useSession } from "next-auth/react";
import { PaymentDTO } from "@/types";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
const AddPayment =React.lazy(()=>import("../../components/AddPayment/addPayment")); 
const DeletePayment =React.lazy(()=>import("../../components/DeletePayment/deletePayment"));
type DeleteDTO={
        name:string,
        id:string|undefined,
    }
export default function PaymentDetails({ endPoint, idParam}:{idParam?:{[key:string]:string}, endPoint:string}){
    const [isDelete, setIsDelete]=useState(false);
    const [deleteParam, setDeleteParam]=useState<DeleteDTO|null>(null);
    const [open, setOpen]=useState<boolean>(false);
     const [downloadModel, setDownloadModel]=useState(false);
    const [paymentDatails, setPaymentDetails]=useState<PaymentDTO[]>([]);
    const [loading, setLoading]=useState(true);
    const [downloadData,setDownloadData]=useState<PaymentDTO[]>([]);
     const { data: session } = useSession();
     let columns=["Payment for","Monthly Fees","Additional Fees","Receipt No",'Pay Date', "Paid Amount",'Layoff Amount','Payment Mode',"Payment Id", "Due", "Action",];
    if(endPoint==="studentPayment"){
     columns=["Payment for","Monthly Fees","Additional Fees","Receipt No","Reciever",'Pay Date', "Paid Amount",'Payment Mode',"Payment Id", "Due", "Action",];
    }  
    
     
      

const generatePDF = async () => {
  const element = document.getElementById("pdf-content");
  if (!element) return;

  // Render HTML to canvas (high quality)
  const canvas = await html2canvas(element, {
    scale: 2,             // doubles resolution for sharp text/images
    useCORS: true,        // allow external images/logos
    backgroundColor: "#ffffff", // ensure white background
  });

  const imgData = canvas.toDataURL("image/jpeg");

  // Half A4 height (portrait) at 96 DPI
  const halfA4Height = 1123 / 2; // px
  const halfA4Width = (canvas.width * halfA4Height) / canvas.height; // scale width proportionally

  // Create jsPDF
  const pdf = new jsPDF({
    orientation: halfA4Width > halfA4Height ? "landscape" : "portrait",
    unit: "px",
    format: [halfA4Width, halfA4Height],
  });

  // Maintain aspect ratio
  const imgProps = pdf.getImageProperties(imgData);
  const imgWidth = halfA4Width;
  const imgHeight = (imgProps.height * imgWidth) / imgProps.width;

  // Center vertically if image is smaller than half-page height
  const yOffset = (halfA4Height - imgHeight) / 2;

  // Add image to PDF
  pdf.addImage(imgData, "JPEG", 0, yOffset, imgWidth, imgHeight);

  // Save PDF
  pdf.save("payment.pdf");
};

    let id='';
    if(idParam){
        id=Object.values(idParam)?.[0];
    }
    const getPayments=useCallback(()=>{
      axios.get(`/api/${endPoint}/${id}`)
      .then(res=>{
        if(res){
          setPaymentDetails(res?.data);
          setLoading(false);
        }
      })
      .catch(error=>{
        console.log(error);
        setLoading(false);
      })
    },[id, endPoint])
    useEffect(()=>{
       getPayments();
    },[getPayments])
    const deleteHandler=()=>{
            axios.delete(`/api/${endPoint}?id=${deleteParam?.id}`)  
            .then(res=>{
                if(res){
                  Notification.success('Payment has been deleted')
                  getPayments();
                  setIsDelete(false);
                }
            })
            .catch(error=>{
                console.log(error);
                Notification.error('Something went wrong!');
            })
        }
     const handleSubmit=async(e:FormEvent<HTMLFormElement>)=>{
            e.preventDefault();
            const form=e.currentTarget;
            const formData=new FormData(form);
            const plainFormData = Object.fromEntries(formData.entries());           
            const method='post';
            const url=`/api/${endPoint}`;            
            const data={...plainFormData, ...idParam}; 
            const message=`Payment has been added`;        
            try{
                 await axios({method, url,data});
                 getPayments();
                setOpen(false);
                Notification.success(message);
            }
            catch(err){
                console.log(err);
                ErrorMessage(err);
            }       
        }
  const handleCheckedCandidates=(item:PaymentDTO, type:string)=>{
  if(type==='add'){
    setDownloadData(prev=>prev.includes(item)?prev:[...prev,item]);
  }
  else{
    setDownloadData(prev=>prev.filter(el=>el._id!==item._id));
  }
}
const totalDues = paymentDatails.length>0? Number(paymentDatails[paymentDatails.length-1]?.due_fees):0;
const allPayMonths=paymentDatails.map(item=>item.pay_month);

const handleDownload=()=>{
    setTimeout(() => {
    generatePDF()
    setDownloadModel(false);
    }, 100);
}
  return(
    <>
     <div className="flex items-center justify-between">
             <h2 className="text-xl mt-7 mb-3">Payment Details</h2>             
              <div className="gap-5 items-center md:flex hidden">
                
                {downloadData?.length===1&&<Button title="Download ⬇️" type="secondary"  onClick={() =>{
               setDownloadModel(true);
                }}/>}
              <Button title="Add Payment" type="primary" onClick={()=>{setOpen(true)}}/>
              </div>            
      </div>
      <div className="gap-2 mb-3 items-center flex md:hidden">
                 
                {downloadData?.length===1&&<Button title="Download ⬇️" type="secondary"  onClick={()=>{
                  setDownloadModel(true);
                }}/>}
              <Button title="Add Payment" type="primary" onClick={()=>{setOpen(true)}}/>
              </div>
        <div className="overflow-x-auto">
            <table className="w-min min-w-full text-sm text-left rtl:text-right text-gray-400">
                    <thead className="text-xs uppercase bg-gray-700">
                      <tr>
                          {columns?.map((item,index)=>{
                            return(
                              <th key={item}  scope="col" className={`px-6 py-3`}>
                              {index===0?                             
                                  <div className='flex item-center gap-5'>
                                    <CheckBox checked={downloadData?.length>0&&downloadData.length===paymentDatails.length} onChange={(e)=>{                                      
                                      if(e.target.checked){
                                        setDownloadData(paymentDatails);
                                      }
                                      else{
                                        setDownloadData([])
                                      }                                      
                                    }}/>
                                    <p className="whitespace-nowrap"> {item}</p>
                                  </div>
                                  :
                              <p className="whitespace-nowrap">{item}</p>
                                  }
                          </th >)
                          }
                          )
                        }                           
                      </tr>
                    </thead>
                    <tbody>
                      {loading?
                                <tr>
                                  <td colSpan={12}><Loader/></td>
                                </tr>:
                                paymentDatails.length===0?
                                <tr>
                                  <td colSpan={12}>
                                    <div className="flex items-center justify-center w-full text-center h-20">
                                      <p>No data found!</p>
                                  </div>
                                  </td>
                                </tr>                               
                                :
                      paymentDatails?.map((item:PaymentDTO,index)=>{
                        return(
                          <tr key={item._id} className={`${index%2===0?'bg-gray-800':'bg-gray-700'} border-gray-700`} style={{background:index%2===0?"rgba(0,0,0,0)":"rgba(0,0,0,0.05", borderBottom:"1px solid #36454F"}}>
                            <td className="px-6 py-4 cursor-pointer" >
                              <div className='flex item-center gap-5'>
                                  <CheckBox checked={downloadData?.includes(item)} onChange={(e)=>{
                                    if(e.target.checked){
                                        handleCheckedCandidates(item,'add');
                                    }
                                    else
                                    {
                                        handleCheckedCandidates(item,'remove');
                                    }                                
                                  }}/>
                                  <p className="whitespace-nowrap">  {dateMonthString(item.pay_month)}</p>
                              </div>
                            </td>
                            <td className="px-6 py-4">{item.monthly_fees}</td>
                           <td className="px-6 whitespace-nowrap py-4">{item.additional_fees?
                            <div>
                              <p>{item.additional_fees}</p>
                              <p>{item.additional_fees_description}</p>
                            </div>:'NA'
                            }</td>
                            <td className="px-6 py-4">{item.receipt_no||'NA'}</td>
                             {endPoint==="studentPayment"&&<td className="px-6 py-4 whitespace-nowrap">{item.received_by||'NA'}</td>}                             
                            <td className="px-6 py-4 whitespace-nowrap">{item.pay_date}</td>
                            <td className="px-6 py-4">{item.paid_amount}</td>
                             {endPoint!=="studentPayment"&&<td className="px-6 py-4 whitespace-nowrap">{item.layoff_amount||0}</td>} 
                            <td className="px-6 py-4">{item.payment_mode??"Cash"}</td> 
                            <td className="px-6 py-4">{item.payment_id??'NA'}</td>                          
                            <td className="px-6 py-4">{item.due_fees}</td>
                            <td className="px-6 py-4 flex items-center gap-2">
                              {/* <EditButton onClick={()=>{setIsEdit(true);
                                setEditParam(item);
                              }}/> */}
                              <DeleteButton onClick={()=>{
                                setIsDelete(true);
                                setDeleteParam({name:item?.pay_month, id:item?._id});            
                              }}/>                            
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
            </table>
          </div>
          {open&&
          <SessionProvider>
          <AddPayment open={open} allPayMonths={allPayMonths} username={session?.user?.name||''} totalDues={totalDues} paymentType={endPoint==="studentPayment"?"student":''} type={"add"}  setOpen={setOpen} handleSubmit={handleSubmit} editParam={null}/>
          </SessionProvider>}
          <DeletePayment open={isDelete} setOpen={setIsDelete} deleteParam={deleteParam} deleteHandler={deleteHandler}/>
            <HiddenInvoice data={downloadData}/>
           <ConfirmModal
          title="Download Receipt"
          open={downloadModel}
          onConfirm={handleDownload}
          setOpen={setDownloadModel}
          loading={loading}
          >
           <p className="text-black justify-center">You are sure, you want to proceed?</p>
          </ConfirmModal>
        </>
  )
}
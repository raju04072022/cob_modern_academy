'use client'
import React, { useEffect, useState } from 'react'
import { SearchInput } from '../../../../components/SearchInput';
import axios from 'axios';
import Loader from '../../../../components/Loader/Loader';
import { useDebounce } from '../../../../components/customHooks/useDeboune';
import { FaArrowLeft } from 'react-icons/fa';
import { useRouter } from 'next/navigation';
import { ConfirmModal } from '@/components/confirmModal/ConfirmModal';
import { HiddenInvoice } from '@/components/paymentDetails/downloadTemplate';
import { PaymentContextProvider } from '@/Context/PaymentContent';
import { PaymentDTO } from '@/types';
import { dateMonthString } from '@/utility/dateToMonth';
import MonthRange from '@/components/MonthRange';
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
const columns=[
  "Receipt No",
  "Student Name",
  "Class",
  "Roll No",
  "Pay Month",
  "Monthly Fees",
  "Pay Date",
  "Paid Amount",
  "Due Fees",
  "Received By",
  "Action"
];
export default function PaymentHistoryTable() {
  const [data,setData]=useState<PaymentDTO[]>([]);
  const [loading,setLoading]=useState(true);
  const [searchKey,setSearchKey]=useState('');
  const router=useRouter();
  const {debounceFetch, searchedData:searchData}=useDebounce(data,['student_name','student_class']);
  const [downloadModel, setDownloadModel]=useState(false);
  const [range, setRange]=useState({start:'', end:''})
  const [downloadData,setDownloadData]=useState<PaymentDTO[]>([]);

  const getPayments=()=>{
    axios.get('/api/studentPayment')
    .then(res=>{
      setData(res?.data);
      setLoading(false);
    })
    .catch(err=>{
      console.log(err);
      setLoading(false);
    })
  }
  useEffect(()=>{
    getPayments();
  },[])
  const handleChange=(value:string)=>{
    setSearchKey(value);
    debounceFetch(value);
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
  const handleDownload=()=>{
    setTimeout(() => {
   generatePDF();
    setDownloadModel(false);
    }, 100);
}
const filteredData=range.start&&range.end?
searchData.filter(data=>data.pay_month>=range.start&&data.pay_month<=range.end)
:
searchData;
  return (
    <div className='w-full flex text-black flex-col gap-2'>
      <div className='flex items-center justify-between'>
        <div className="flex items-center gap-3 text-white">
          <FaArrowLeft className="cursor-pointer" size={30} onClick={()=>router.back()}/>
          <h1 className='text-2xl font-semibold text-white'>Payment History</h1>
        </div>      
        <div className='flex items-center gap-5'>
          <MonthRange onChange={(e)=>{
            setRange(prev=>({...prev, [e.name]:e.value}));
          }}/>
          <SearchInput/>
        </div>
      </div>
      <div className='overflow-x-auto'>
        <table className="min-w-full w-min text-sm text-left text-gray-400 bg-gray-800">
          <thead className="text-xs uppercase bg-gray-700 text-gray-400">
            <tr>
              {columns.map(item=>(
                <th key={item} className="px-6 py-3 whitespace-nowrap">{item}</th>
              ))}
            </tr>
          </thead>
          <tbody>
          {loading ?
            <tr>
              <td colSpan={columns.length}><Loader/></td>
            </tr>
          :
            filteredData.length===0 ?
            <tr>
              <td colSpan={columns.length}>
                <div className="flex items-center justify-center h-20">
                  No data found
                </div>
              </td>
            </tr>
          :
            filteredData.map(item=>(
              <tr key={item._id} style={{borderBottom:'1px solid gray'}}>
                <td className="px-6 py-4">{item.receipt_no}</td>
                <td className="px-6 py-4 whitespace-nowrap">{item.student_name}</td>
                <td className="px-6 py-4">{item.student_class}</td>
                <td className="px-6 py-4">{item.student_roll}</td>
                <td className="px-6 py-4 whitespace-nowrap">{dateMonthString(item.pay_month)}</td>
                <td className="px-6 py-4">{item.monthly_fees}</td>
                <td className="px-6 py-4">
                  {item.pay_date ? new Date(item.pay_date).toLocaleDateString() : "-"}
                </td>
                <td className="px-6 py-4">{item.paid_amount}</td>
                <td className="px-6 py-4">{item.due_fees}</td>
                <td className="px-6 py-4 whitespace-nowrap">{item.received_by}</td>
                 <td className="px-6 py-4 flex items-center gap-2">
                  <button
                  className='text-white px-5 py-2 rounded-md bg-blue-500'
                   onClick={()=>{
                   setDownloadModel(true);
                    setDownloadData([item]);
                  }}>Download</button>                 
                </td>
              </tr>
            ))
          }
          </tbody>
        </table>
      </div>
      <ConfirmModal
      title="Download Payment Receipt"
      open={downloadModel}
      onConfirm={handleDownload}
      setOpen={setDownloadModel}
      loading={loading}
      >
         <p className="text-black justify-center">You are sure, you want to proceed?</p>
      </ConfirmModal>
      <PaymentContextProvider monthly_fees={Number(downloadData[0]?.monthly_fees??0)} personalInfo={
          { name:downloadData[0]?.student_name||'',
            roll_no:downloadData[0]?.student_roll||'',
            class:downloadData[0]?.student_class||'',
            father_name:downloadData[0]?.father_name||'',
            reg_no:downloadData[0]?.father_name||'', 
            student_code:downloadData[0]?.student_code||'',     
        }}>
      <HiddenInvoice data={downloadData}/>
      </PaymentContextProvider>
    </div>
  )
}
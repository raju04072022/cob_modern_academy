
'use client'
import { useReactToPrint } from "react-to-print";
import React, { useRef } from "react"
import { instituteInfo } from "@/constant";
import './style.css'
import { SUBDTO } from "@/types";
import numberToWords from "number-to-words";


function dateToWords(dateStr: string): string {
  const [yearStr, monthStr, dayStr] = dateStr.split("-");

  const day = parseInt(dayStr, 10);
  const month = parseInt(monthStr, 10);
  const year = parseInt(yearStr, 10);

  // Month names
  const months = [
    "JANUARY",
    "FEBRUARY",
    "MARCH",
    "APRIL",
    "MAY",
    "JUNE",
    "JULY",
    "AUGUST",
    "SEPTEMBER",
    "OCTOBER",
    "NOVEMBER",
    "DECEMBER",
  ];

  // Convert day to words
  const dayWords = numberToWords.toWords(day).toUpperCase(); // e.g. 18 → EIGHTEEN

  // Convert year to words
  const yearWords = numberToWords.toWords(year).toUpperCase(); // e.g. 2026 → TWO THOUSAND TWENTY SIX

  return `${dayWords} ${months[month - 1]} ${yearWords}`;
}

const generateGrade=(percentage:number)=>{
  let grade = "D";
  if (percentage >= 90) grade = "A+";
  else if (percentage >= 80) grade = "A";
  else if (percentage >= 70) grade = "B+";
  else if (percentage >= 60) grade = "B";
  else if (percentage >= 45) grade = "C+";
  else if (percentage >= 25) grade = "C";
  return grade;
}



 function PrintMarksheet (
  {setPage, subjects, name, studentClass, rollno, father_name, mother_name,section,
     workEducationMarks, studentId, rank,
  }
  :{setPage:(val:string)=>void, subjects:SUBDTO[], name:string,
     studentClass:string, rollno:string, father_name:string, mother_name:string,
     section:string, studentId:string,
     workEducationMarks:number,
      rank:number,
    }) {
  const ref = useRef<HTMLDivElement|null>(null);
    const printMarksheet = useReactToPrint({
    contentRef: ref,
    documentTitle: "marksheet",
    
    pageStyle: `
      @page { size: A4 landscape; margin: 16mm;  }
    `
  });

  const fullMarks =
    studentClass === 'IV'
      ? [10,20,30,40,30,70]
      : ['V','VI','VII','VIII'].includes(studentClass)
        ? [0,50,0,50,10,90]
        : ['IX','X'].includes(studentClass)
          ? [10,40,10,40,10,90]
          : [10,20,30,40,30,70];
  const termColumnSpans = [0, 1, 2].map((termIndex) =>
    fullMarks[termIndex * 2] === 0 ? 1 : 2
  );
  const termColumnsCount = termColumnSpans.reduce((total, span) => total + span, 0);
  const total_fullMarks=fullMarks.reduce((item,tot)=>tot+item, 0);
  const totalMarks=subjects.length*100+100;
  const totalMarksObtained=subjects.reduce((tot, marks)=>tot+(marks.terms.reduce((t, term)=>t+term.internal+term.summative, 0)/total_fullMarks*100), 0)+workEducationMarks;
  const overallPercentage=parseFloat((totalMarksObtained/totalMarks*100).toFixed(2));
  const overallGrade=generateGrade(overallPercentage);
  const classSequence=['IV','V','VI','VII','VIII','IX','X','XI','XII'];
  const currentClassIndex=classSequence.indexOf(studentClass);
  const nextClass=currentClassIndex >= 0 && currentClassIndex < classSequence.length - 1
    ? classSequence[currentClassIndex + 1]
    : 'PASSED';

  const gradScales=[
    {
      range:'90 - 100',
      grade:'A+'
    },
    {
      range:'80 - 89',
      grade:'A'
    },
    {
      range:'70 - 79',
      grade:'B+'
    },
    {
      range:'60 - 69',
      grade:'B'
    },
    {
      range:'45 - 59',
      grade:'C+'
    },
    {
      range:'25 - 44',
      grade:'C'
    },
    {
      range:'BELOW - 25',
      grade:'D'
    }
  ]
  return (
    <>
    <div className="overflow-x-auto">
    <div ref={ref} className="flex flex-col mx-auto" style={{
           height:'216mm',
           background:'#B3F2C6', 
           width:'305mm',
           boxSizing:'border-box',
        

      }}>
        <div className=" text-black h-full" style={{margin:"1.5rem",    border:"2px solid black"}}>
         <div className="flex gap-5 justify-between px-5 items-center mt-2">
         <div className="flex justify-center">
          <img src={instituteInfo?.logo} alt="logo" className="w-30 h-30"/>
         </div>
         <div className="flex flex-col justify-center items-center font-semibold gap-1">
           <div className="flex flex-col justify-center items-center font-semibold gap-1">
                <h1 className="text-2xl mb-1 underline-offset-6 underline">AN NOOR MODEL MISSION (BOYS')</h1>
                <h3 className="text-sm underline-offset-4 underline">ELAJANERKUTHI (SATMILE) COOCHBEHAR</h3>
                <h2 className="text-lg px-1 py-0.5 underline-offset-4 underline mt-2">PROGRESS REPORT - 2026</h2>
           </div>
         </div>
          <div className="flex justify-center">
          <img src={instituteInfo?.logo} alt="logo" className="w-30 h-30"/>
         </div>
         </div>
         <div className="mt-10 mb-1 border-b-2 w-full font-semibold text-sm flex items-center justify-around">
         <p>NAME : <span>{name}</span></p>
          <p>CLASS :<span>{studentClass}</span> </p>
           <p>ROLL NO : <span>{rollno}</span></p>
         </div>
        
         
         <table className="term-table w-full text-xs ">
          <tbody>
            <tr>
              <td colSpan={3} style={{ background: "#B7CCA3"}}></td>
              
              <td colSpan={termColumnSpans[0]} style={{fontSize:"0.9rem", background: "#B7CCA3"}} className="font-semibold">TERM I</td>
              <td colSpan={termColumnSpans[1]} style={{fontSize:"0.9rem", background: "#B7CCA3"}} className="font-semibold">TERM II</td>
              <td colSpan={termColumnSpans[2]} style={{fontSize:"0.9rem", background: "#B7CCA3"}} className="font-semibold">TERM III</td>
              <td colSpan={5} style={{ background: "#B7CCA3"}}></td>
              
            </tr>
            <tr>
              <td colSpan={3} className="font-semibold" style={{fontSize:'0.8rem'}}>SUBJECT</td>
              {termColumnSpans.map((columnSpan, termIndex) => (
                columnSpan === 1
                  ? <td className="marks-header" key={termIndex}></td>
                  : <React.Fragment key={termIndex}>
                      <td className="marks-header">ORAL</td>
                      <td className="marks-header">WRITTEN</td>
                    </React.Fragment>
              ))}
              <td>TOTAL</td>
              <td>AVERAGE</td>
              <td rowSpan={2}>% OF MARKS</td>
              <td rowSpan={2}>GRADE</td>
              <td rowSpan={2}>REMARKS</td>
            </tr>
            <tr>
              <td colSpan={3} style={{fontSize:"0.9rem"}} className="font-semibold">Full Marks</td>
              {termColumnSpans.map((columnSpan, termIndex)=>{
                const oralMarks = fullMarks[termIndex * 2];
                const writtenMarks = fullMarks[termIndex * 2 + 1];
                return(
                  <React.Fragment key={termIndex}>
                    {columnSpan === 1
                      ? <td style={{fontSize:"1rem"}} className="font-bold">{writtenMarks}</td>
                      : <>
                          <td style={{fontSize:"1rem"}} className="font-bold">{oralMarks}</td>
                          <td style={{fontSize:"1rem"}} className="font-bold">{writtenMarks}</td>
                        </>}
                  </React.Fragment>
                )
              })}

              <td style={{fontSize:"1rem"}} className="font-bold">{total_fullMarks}</td>
              <td style={{fontSize:"1rem"}} className="font-bold">100</td>
             
             
            </tr>
           
              {subjects.map((item,index)=>{
                const subjectWiseTotalObtained=item.terms.reduce((tot,item)=>item.internal+item.summative+tot,0);
                const ratio=subjectWiseTotalObtained/total_fullMarks
                const percentage=(ratio*100).toFixed(2);
                const average=parseFloat((ratio*100).toFixed(2));
                const grade=generateGrade(ratio*100);

                return(
                  <tr key={index}>
                    <td colSpan={3} style={{textAlign:'left',paddingLeft:"0.3rem"}} className="whitespace-nowrap font-semibold">{index+1+'. '+item.subject}</td>
                    {item.terms?.map((term,index2)=>{
                      return(
                        termColumnSpans[index2] === 1
                          ? <td key={index2}>{term.summative}</td>
                          : <React.Fragment key={index2}>
                              <td>{term.internal}</td>
                              <td>{term.summative}</td>
                            </React.Fragment>
                      )
                    })}
                    <td style={{fontSize:"0.8rem"}} className="font-semibold">{subjectWiseTotalObtained}</td>
                    <td style={{fontSize:"0.8rem"}} className="font-semibold">{average}</td>
                    <td style={{fontSize:"0.8rem"}} className="font-semibold">{percentage}</td>
                    <td style={{fontSize:"0.8rem"}} className="font-semibold">{grade}</td>
                    <td style={{fontSize:"0.8rem"}} className="font-semibold"></td>
                  </tr>
                  
                )
              })}
              <tr>
                <td className="whitespace-nowrap font-semibold" colSpan={3} style={{textAlign:'left',paddingLeft:"0.3rem"}}>{subjects.length+1+'. '} WORK & PHYSICAL EDUCATION</td>
                 <td colSpan={termColumnsCount} style={{fontSize:"0.8rem"}} className="font-semibold">{workEducationMarks}</td>
                 <td style={{fontSize:"0.8rem"}} className="font-semibold">{workEducationMarks}</td>
                  <td style={{fontSize:"0.8rem"}} className="font-semibold">{workEducationMarks}</td>
                  <td style={{fontSize:"0.8rem"}} className="font-semibold">{workEducationMarks?.toFixed(2)}</td>
                  <td style={{fontSize:"0.8rem"}} className="font-semibold">{generateGrade(workEducationMarks)}</td>
                    <td style={{fontSize:"0.8rem"}} className="font-semibold"></td>
              </tr>                                          
          </tbody>
         </table>
         <div className="flex font-semibold mt-5 mx-10 justify-between items-center">
          <p>RESULT : PROMOTED TO CLASS <span className="w-10">: {nextClass}</span></p>
          <div className="flex flex-col gap-3 w-50">
            <div className="flex w-full">
              <p>OVERALL GRADE :</p>
               <div className=" flex-1 text-center">{overallGrade}</div>
            </div>
             <div className="flex w-full">
              <p>PERCENTAGE :</p>
               <div className=" flex-1 text-center"> {overallPercentage.toFixed(2)}%</div>
            </div>
          </div>
         </div>

         <div className="flex justify-between items-end mt-4 px-4 gap-6">
            <table className="border-2 font-semibold marksheet_class_table">
              <thead>
                <tr>
                  <th className="border-2 px-3">GRADE SCALE</th>
                  <th className="border-2 px-3">GRADE</th>
                </tr>
              </thead>
              <tbody>
               {gradScales?.map((item)=>{
                return(
                  <tr key={item.range}>
                    <td className="border-2">{item.range}</td>
                    <td className="border-2">{item.grade}</td>
                  </tr>
                )
               })}
              </tbody>
            </table>
               <div className="flex flex-col gap-2">
             <table className="border-2 font-semibold self-end">
              <tbody>
                <tr>
                  <td className="border-2 whitespace-nowrap px-2">GRAND TOTAL</td>
                  <td className="border-2 whitespace-nowrap px-2">{totalMarksObtained.toFixed(2)}</td>
                </tr>
                 <tr>
                  <td className="border-2 whitespace-nowrap px-2">POSITION</td>
                  <td className="border-2 whitespace-nowrap px-2">{rank}</td>
                </tr>
              </tbody>
            </table>
            <div className="flex justify-between items-center gap-10 mt-20">
            <p className="self-end text-xs pb-1 whitespace-nowrap">SIGNATURE OF THE CLASS TEACHER WITH DATE</p>
            <p className="self-end text-xs pb-1 whitespace-nowrap">SIGNATURE OF GAURDIAN WITH DATE</p>
            <p className="self-end text-xs pb-1 whitespace-nowrap">SIGNATURE OF THE HEAD OF THE INSTITUTE WITH DATE</p>
           </div>
           </div>
          
         </div>
        
        </div>
    </div>
    </div>
    
    <div className="mt-5 flex items-center gap-5 justify-center">
        <button onClick={()=>{
            setPage('generate-marksheet');
        }} className="bg-red-400 px-4 py-2 rounded-md cursor-pointer">
        Back 
     </button>
    <button onClick={printMarksheet} className="bg-blue-600 px-4 py-2 rounded-md cursor-pointer">
        Print 
     </button>
    
     </div>
    </>

  );
};

export default PrintMarksheet

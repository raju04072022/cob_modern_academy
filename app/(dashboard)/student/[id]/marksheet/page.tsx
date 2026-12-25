'use client'
import { useEffect, useState } from "react"
import GenerateMarksheet from "./generateMarksheet"
import PrintMarksheet from "./printMarksheet"
import { useSearchParams } from "next/navigation"
import { SUBDTO } from "@/types"
const classIV={
  term_1:{ internal:10, summative:20},
  term_2:{ internal:30, summative:40},
  term_3:{ internal:30, summative:70},
}

const classVtoVIII={
  term_1:{ internal:0, summative:50},
  term_2:{ internal:0, summative:50},
  term_3:{ internal:10, summative:90},
}

const classIXtoX={
  term_1:{ internal:10, summative:40},
  term_2:{ internal:10, summative:40},
  term_3:{ internal:10, summative:90},
}

const upperLimit: Record<string, {
  term_1: { internal: number; summative: number };
  term_2: { internal: number; summative: number };
  term_3: { internal: number; summative: number };
}>={
  IV: classIV,
  V: classVtoVIII,
  VI: classVtoVIII,
  VII: classVtoVIII,
  VIII: classVtoVIII,
  IX: classIXtoX,
  X: classIXtoX,
}
export default function Marksheet(){
   const params = useSearchParams();
    const name = params.get("name")||'';
    const rollno = (params.get("rollno"))||'';
    const studentClass = params.get("cur_class")||'';
    const father_name = params.get("father_name")||'';
    const mother_name = params.get("mother_name")||'';
    const studentId = params.get("studentId")||'';
    const section=params.get("section")||'';
  const [page, setPage]=useState('generate-marksheet');
   const [subjects, setSubjects]=useState<SUBDTO[]>([]);
    const [workEducationMarks, setWorkEducationMarks]=useState(0);
    const [rank, setRank]=useState(0);

    useEffect(()=>{
      if(studentClass){
        const classLimits = upperLimit[studentClass] ?? upperLimit.V;
        const termsArr=[
              {internal:0, summative:0,internal_max:classLimits.term_1.internal,  summative_max:classLimits.term_1.summative},
              {internal:0, summative:0,internal_max:classLimits.term_2.internal,  summative_max:classLimits.term_2.summative},
              {internal:0, summative:0,internal_max:classLimits.term_3.internal,  summative_max:classLimits.term_3.summative},
            ]
            let tempSubs;
            if(studentClass==='V'){
              tempSubs=[
                  {
                    subject:'BENGALI',
                    terms:termsArr
                  },
                  {
                    subject:'ENGLISH',
                    terms:termsArr
                  },
                  {
                    subject:'MATHEMATICS',
                    terms:termsArr
                  },
                  {
                    subject:'ENVIRONMENTAL SCIENCE',
                    terms:termsArr
                  },
                  
                  {
                    subject:'ARABIC',
                    terms:termsArr
                  }]
            }
            else{
              tempSubs=[
                {
                  subject:'BENGALI',
                  terms:termsArr
                },
                {
                  subject:'ENGLISH',
                  terms:termsArr
                },
                {
                  subject:'MATHEMATICS',
                  terms:termsArr
                },
                {
                  subject:'PHYSICAL SCIENCE AND ENVIRONMENT',
                  terms:termsArr
                },
                {
                  subject:'LIFE SCIENCE AND ENVIRONMENT',
                  terms:termsArr
                },
                {
                  subject:'HISTORY AND ENVIRONMENT',
                  terms:termsArr
                },
                {
                  subject:'GEOGRAPHY AND ENVIRONMENT',
                  terms:termsArr
                },
                {
                  subject:'ARABIC',
                  terms:termsArr
                }]
            }
        setSubjects(tempSubs)
      }
    },[studentClass])
   
  return(
     page==='generate-marksheet'? <GenerateMarksheet setPage={setPage} setWorkEducationMarks={setWorkEducationMarks} setSubjects={setSubjects} setRank={setRank} subjects={subjects}/>:
    <PrintMarksheet setPage={setPage} subjects={subjects} {...{name, rollno,studentId, studentClass,father_name, mother_name, section, workEducationMarks, rank}}/>
   
  )
}
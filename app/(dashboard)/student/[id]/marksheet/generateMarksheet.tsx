import React from 'react'
import Back from './Back'
import { SUBDTO } from '@/types'

type Props = {
  setPage: (val: string) => void,
  subjects: SUBDTO[],
  setSubjects: (val: SUBDTO[]) => void,
  setWorkEducationMarks:(val:number)=>void,
  setRank:(val:number)=>void
}

const GenerateMarksheet = ({ setPage, subjects, setSubjects, setWorkEducationMarks, setRank }: Props) => {

  const handleSubjectChange = (
    value: string,
    index: number,
  ) => {
    let temp=[...subjects];
    temp[index]={...temp[index], subject:value};
    setSubjects(temp);
  }
 const handleMarksChange = (
  value: number,
  key: keyof {
    internal: number;
    summative: number;
    internal_max: number;
    summative_max: number;
  },
  index: number,
  parentIndex: number,
) => {
  const updatedSubjects = subjects.map((subject, sIndex) => {
    if (sIndex !== parentIndex) return subject;

    return {
      ...subject,
      terms: subject.terms.map((term, tIndex) => {
        if (tIndex !== index) return term;

        return {
          ...term,
          [key]: value,
        };
      }),
    };
  });

  setSubjects(updatedSubjects);
};
  return (
    <div>
      <div className="flex items-center gap-3">
        <Back/>
        <h1 className="text-2xl">Generate Student Marksheet</h1>
      </div>
      <form
      onSubmit={(e)=>{
        e.preventDefault();
        setPage('print-marksheet');
      }}
       className="grid md:grid-cols-2 grid-cols-1  gap-6 my-10 mt-5 " style={{rowGap:'4rem'}}>
        {subjects?.map((item, index) => (
          <div key={index} className="flex  flex-col md:gap-7 gap-3 ">
            
            <div className="w-full flex flex-col gap-2">
              <label>Subject</label>
              <input
                type="text"
                placeholder="Enter the Subject"
                value={item.subject}
                onChange={(e) =>
                  handleSubjectChange( e.target.value, index, )
                }
                className="border rounded-md p-3 w-full bg-white text-black"
              />
            </div>
            {item.terms.map((term, idx)=>{
              return(
                <div className='flex items-center gap-5' key={idx}>
              <h1>TERM {idx===0?'I':idx===1?'II':'III'}:</h1>
              <div  className='flex-1'>
                 <label>ORAL</label>
                <input
                  type="number"
                  required
                  placeholder={`Enter the marks (Max - ${term.internal_max})`}
                  min={0}
                  max={term.internal_max}
                  disabled={term.internal_max === 0}
                  value={term.internal === 0 ? '' : term.internal}
                  onChange={(e) =>
                   handleMarksChange(Number(e.target.value), 'internal', idx, index)
                  }
                  className="border rounded-md p-3 w-full bg-gray-400 text-black"
                />
              </div>
               <div className='flex-1'>
                 <label>WRITTEN</label>
                <input
                  type="number"
                  required
                  placeholder={`Enter the marks (Max - ${term.summative_max})`}
                  min={0}
                  max={term.summative_max}
                  value={term.summative === 0 ? '' : term.summative}
                  onChange={(e) =>
                    handleMarksChange(Number(e.target.value), 'summative', idx, index)
                  }
                  className="border rounded-md p-3 w-full bg-gray-400 text-black"
                />
              </div>
            </div>
              )
            })}
                      
          </div>
        ))}
        <div className='flex items-center gap-5'>
           <div className="w-full flex flex-col gap-2">
              <label>Subject</label>
              <input
                type="text"
                placeholder="Enter the Subject"
               value={"WORK & PHYSICAL EDUCATION"}
                onChange={(e) =>
                  null
                }
                className="border rounded-md p-3 w-full bg-white text-black"
              />
            </div>
            <div className="w-full flex flex-col gap-2">
              <label>Marks Obtained</label>
              <input
                type="number"
                 min={0}
                max={100}
                required
                placeholder="Enter Marks (Max - 100)"
                onChange={(e) =>
                  setWorkEducationMarks(Number(e.target.value))
                }
                className="border rounded-md p-3 w-full bg-gray-400 text-black"
              />
            </div>
        </div>  
        <div className="w-full flex flex-col gap-2">
          <label>Rank</label>
          <input
            type="number"
            min={1}
            required
            placeholder="Enter Position / Rank"
            onChange={(e) => setRank(Number(e.target.value))}
            className="border rounded-md p-3 w-full bg-gray-400 text-black"
          />
        </div>
         <div className="flex justify-center items-center gap-5">
        <button
           onClick={() => setPage('print-marksheet')}
          type='submit'
          className="bg-blue-400 px-4 py-2 h-max rounded-md cursor-pointer"
        >
          Generate Marksheet
        </button>
      </div>          
      </form>
     
    </div>
  )
}
export default GenerateMarksheet

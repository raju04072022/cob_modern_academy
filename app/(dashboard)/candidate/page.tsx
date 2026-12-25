'use client'
import React, { useEffect, useState } from 'react'
import { SearchInput } from './../../../components/SearchInput';
import { Button, DeleteButton, EditButton } from './../../../components/Button';
import { DeleteStudent } from './DeleteStudent';
import axios from 'axios';
import { ConfirmModal } from './../../../components/confirmModal/ConfirmModal';
import CheckBox from './../../../components/Checkbox/Checkbox';
import Notification from './../../../components/Notification/Notifcation';
import Loader from './../../../components/Loader/Loader';
import { useDebounce } from './../../../components/customHooks/useDeboune';
import { CandidateDTO } from '@/types';
import { ErrorMessage } from '@/utility/errorMessage';
const columns=[
 {title: "Name", width:'15rem'},
 {title: "Phone", width:'10rem'},
 {title:"Gender", width:'10rem'},
{title: "DOB", width:'10rem'},
 {title: "Class (Cur)", width:'10rem'},
 {title: "Marks (Prev)", width:'10rem'},
 {title: "School (Prev)", width:'10rem'},
 {title: "Address", width:'20rem'},
 {title: "Father's Name", width:'10rem'},
 {title: "Father's Ocupation", width:'10rem'},
 {title: "Mother's Name", width:'10rem'},
 {title: "Mother's Ocupation", width:'10rem'},
 {title: "Family Income (Yearly)", width:'10rem'},
 {title: "Action", width:'10rem'},
  ];
  interface SelectDTO{
    name:string,
  }
export default function Student() {
  const [open, setOpen]=useState<boolean>(false);
  const [candidatesData, setCandidatesData]=useState([]);
  const [isDelete, setIsDelete]=useState(false);
  const [isAllSelectModal, setIsAllSelectModal]=useState(false);
  const [deleteParam, setDeleteParam]=useState({name:'', id:''});
  const [selectParam, setSelectParam]=useState<null|SelectDTO>(null);
  const [searchKey, setSearchKey]=useState('');
  const [loading, setLoading]=useState(false);
  const [isAllSelected, setIsAllSelected]=useState(false);
  const [selectedCandidates, setSelectedCandidates]=useState<string[]>([]);
  const {debounceFetch, searchedData:searchData}=useDebounce(candidatesData, ['name']);
  const getCandidates=()=>{
     axios.get('/api/newStudentRegistration')
    .then(res=>{
      if(res){
        setCandidatesData(res?.data);
        setLoading(false);
      }
    })
    .catch(error=>{
      console.log(error);
      setLoading(false);
    })
  }
  useEffect(()=>{
   getCandidates();
  },[]);
  const handleChange=(value:string)=>{
        setSearchKey(value);
        debounceFetch(value);
    };
const handleSelect=async()=>{
  try{
    setLoading(true);
    const method='post';
    const url='/api/newStudentRegistration';
    await axios({method,url,data:{...selectParam, type:'SELECT'}});
    getCandidates();
     Notification.success("Candidate has registered as student!");
  }
  catch(error){
     ErrorMessage(error);
    console.log(error)
  }
  finally{
    setOpen(false);
    setLoading(false);
  } 
}
const handleCheckedCandidates=(id:string, type:string)=>{
  if(type==='add'){
    setSelectedCandidates(prev=>prev.includes(id)?prev:[...prev,id]);
  }
  else{
    setSelectedCandidates(prev=>prev.filter(el=>el!==id));
  }
}
const registerAllSelectedCandidatesAsStudents=async()=>{
  const method='post';
  const url='/api/newStudentRegistration/register-as-students';
  const data=selectedCandidates;
  try{
    await axios({method, url, data});
    getCandidates();
    setSelectedCandidates([]);
    Notification.success("Selected candidates have registered as students!");
    setIsAllSelectModal(false);
    setIsAllSelected(false);
  }
  catch(error){
    console.log(error);
     ErrorMessage(error);
  }
}
  return (
    <div className='w-full flex text-black flex-col gap-2' >
      <div className='flex items-center justify-between'>
         <h1 className='text-2xl font-semibold text-white'>Candidates</h1>
         <div className='hidden md:flex items-center gap-5'>
            {selectedCandidates.length>0&&<Button type='primary' title='Register as Students' onClick={()=>setIsAllSelectModal(true)}/>}
              <SearchInput/>
         </div>
      </div>
      <div className='md:hidden flex items-center gap-5'>
            {selectedCandidates.length>0&&<Button type='primary' title='Register' onClick={()=>setIsAllSelectModal(true)}/>}
              <SearchInput/>
         </div>
      <div className="overflow-x-auto">
      <table className="w-max min-w-full table-fixed text-sm text-left rtl:text-right text-gray-400">
        <thead className="text-xs uppercase bg-gray-700">
          <tr>
              {columns?.map((item,index)=><th key={item.title} scope="col" className={`px-6 py-3 whitespace-nowrap`}>             
                {index===0?<div className='flex item-center gap-5'>
                  <CheckBox checked={isAllSelected||(selectedCandidates.length>0&&selectedCandidates.length===searchData.length)} onChange={(e)=>{
                    setIsAllSelected(e.target.checked);
                    if(e.target.checked){
                      setSelectedCandidates(searchData?.map((item:CandidateDTO)=>item._id));
                    }
                    else{
                      setSelectedCandidates([]);
                    }                    
                  }}/>
                  <p className='whitespace-nowrap'> {item.title}</p>
                </div>:
                <p className='whitespace-nowrap'>{item.title}</p>}
                </th >)}
          </tr>
        </thead>
        <tbody>
           {loading?
          <tr>
            <td colSpan={12}><Loader/></td>
          </tr>:
            searchData?.length>0?
          searchData?.map((item:CandidateDTO)=>{
            return(
              <tr key={item._id} style={{borderBottom:'1px solid gray'}}>
                <td className="px-6 py-4 cursor-pointer" >
                  <div className='flex item-center gap-5'>
                    <CheckBox checked={selectedCandidates?.includes(item._id)} onChange={(e)=>{
                      if(e.target.checked){
                         handleCheckedCandidates(item?._id,'add');
                      }
                      else
                      {
                         handleCheckedCandidates(item?._id,'remove');
                      }                    
                    }}/>
                    <p className='whitespace-nowrap'> {item.name}</p>
                  </div>
                 </td>
                  <td className="px-6 py-4 whitespace-nowrap">{item.phone}</td>
                   <td className="px-6 py-4 whitespace-nowrap">{item.gender||'NA'}</td>
                   <td className="px-6 py-4 whitespace-nowrap">{item.dob||'NA'}</td>
                <td className="px-6 py-4 whitespace-nowrap">{item.class}</td>
                <td className="px-6 py-4 whitespace-nowrap">{item.marks||'NA'}</td>             
                <td className="px-6 py-4 whitespace-nowrap">{item.school||'NA'}</td>
                 <td className="px-6 py-4 whitespace-nowrap">{item.address?
                 item.address?.village+', '+ item.address?.po+', '+ item.address?.district+', '+ item.address?.pin
                 :'NA'}</td>
                <td className="px-6 py-4 whitespace-nowrap">{item.father_name||'NA'}</td>
                <td className="px-6 py-4 whitespace-nowrap">{item.father_ocupation||'NA'}</td>
                <td className="px-6 py-4 whitespace-nowrap">{item.mother_name||'NA'}</td>
                <td className="px-6 py-4 whitespace-nowrap">{item.mother_ocupation||'NA'}</td>
                <td className="px-6 py-4 whitespace-nowrap">{item.family_income||'NA'}</td>                 
                <td className="px-6 py-4 flex items-center gap-2">
                  <EditButton onClick={()=>{
                    setSelectParam(item);
                    setOpen(true);
                  }}
                  title='Register'
                  />
                  <DeleteButton onClick={()=>{
                    setIsDelete(true);
                    setDeleteParam({name:item?.name, id:item?._id});
                  }}/>
                </td>
              </tr>
            )
          }):
          <tr>
            <td  colSpan={12} className="text-center py-4">
              <p>No Candidates found!</p>
            </td>
          </tr>
        }
        </tbody>
      </table>
      </div>
       <DeleteStudent open={isDelete} setOpen={setIsDelete} deleteParam={deleteParam} getCandidates={getCandidates}/>
       <ConfirmModal
       open={open||isAllSelectModal}
       setOpen={isAllSelectModal?setIsAllSelectModal:setOpen}
       onConfirm={isAllSelectModal?registerAllSelectedCandidatesAsStudents:handleSelect}
       title={"Register as Students"}
       loading={loading}
       >
        {isAllSelectModal
        ?
        <p>You are sure, you want to register  the seleted candidates as students?</p>
        :
        <p>You are sure, you want to register the candidate, <b>{selectParam?.name}</b> as student?</p>}
       </ConfirmModal>
    </div>
  )
}







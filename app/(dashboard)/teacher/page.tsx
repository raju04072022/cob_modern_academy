
'use client'
import React, { useEffect, useState } from 'react'
import { SearchInput } from '../../../components/SearchInput';
import { AddButton, Button, DeleteButton, EditButton } from '../../../components/Button';
import axios from 'axios';
import { useRouter } from "next/navigation";
import Loader from '../../../components/Loader/Loader';
import { useDebounce } from '../../../components/customHooks/useDeboune';
import { FaHandPointRight } from 'react-icons/fa';
import Notification from '../../../components/Notification/Notifcation';
import { ErrorMessage } from '../../../utility/errorMessage';
import { TeacherDTO } from '@/types';
import Image from 'next/image';
const AddTeacherModal =React.lazy(()=>import('./addTeacher'));
const DeleteTeacher =React.lazy(()=>import('./deleteTeacher'));
const columns=["Name","Gender", "email", "Phone","Monthly Salary", "Due Salary","Action",];
export default function Teacher() {
  const [open, setOpen]=useState<boolean>(false);
  const [teachersData, setTeachersData]=useState<TeacherDTO[]>([]);
  const [isEdit, setIsEdit]=useState(false);
  const [isDelete, setIsDelete]=useState(false);
  const [deleteParam, setDeleteParam]=useState({name:'', id:''});
  const [editParam, setEditParam]=useState<TeacherDTO|null>(null);
  const [searchKey, setSearchKey]=useState('');
  const [loading, setLoading]=useState(true);
  const router=useRouter();
  const {debounceFetch, searchedData:searchData}=useDebounce(teachersData,['name']);
  const [selectedTeachers, setSelectedTeachers]=useState<string[]>([]);
  const [isAllSelected, setIsAllSelected]=useState(false);
  const [clearDueModal, setClearDueModal]=useState(false);
  const getTeachers=()=>{
     axios.get('/api/teacher')
    .then(res=>{
      if(res){
        setTeachersData(res?.data);
        setLoading(false);
      }
    })
    .catch(error=>{
      console.log(error);
      setLoading(false);
    })
  }
  useEffect(()=>{
   getTeachers();
  },[]);
  const handleChange=(value:string)=>{
        setSearchKey(value);
        debounceFetch(value);
    };
   const generateCMPS=async()=>{
    const method='get';
    const url="/api/teacherPayment/generate-monthly-payment";
    try{
      const res=await axios({method, url});
      Notification.success(res?.data?.message);
    }
    catch(error){
      ErrorMessage(error);
    }   
   }
   const handleCheckedTeachers=(id:string, type:string)=>{
  if(type==='add'){
    setSelectedTeachers(prev=>prev.includes(id)?prev:[...prev,id]);
  }
  else{
    setSelectedTeachers(prev=>prev.filter(el=>el!==id));
  }
}
const handleClearDues=async()=>{
  setLoading(true);
  const method='patch';
            const url=`/api/teacher/clearDues`;
            const data=selectedTeachers; 
            const message=`Dues have been cleared`;        
            try{
                 await axios({method, url,data});
                 getTeachers();
                Notification.success(message);
            }
            catch(err){
                console.log(err);         
                ErrorMessage(err);
            }
            finally{
              setLoading(false);
               setSelectedTeachers([]);
            }   
}
  return (
    <div className='w-full flex text-black flex-col gap-2' >
      <div className='flex items-center justify-between'>
         <h1 className='text-2xl font-semibold text-white'>Teachers</h1>
         <div className='md:flex hidden items-center gap-5'>
          {/* {selectedTeachers?.length>0&&<Button type="primary" title="Clear Dues ❌" onClick={()=>setClearDueModal(true)}/>} */}
           {/* <Button type='primary' title="Generate CMPS" onClick={generateCMPS}/> */}
            <Button type='secondary' title="Payment History ➤" onClick={()=>{
                           router.push('/teacher/payment-history')
                          }}/>
              <SearchInput/>
               <AddButton onClick={()=>setOpen(true)} title={"Add Teacher"}/>                     
         </div>
      </div>
       <div className='flex md:hidden items-center gap-5'>
          {/* {selectedTeachers?.length>0&&<Button type="primary" title="C Dues ❌" onClick={()=>setClearDueModal(true)}/>}
           <Button type='primary' title="Gen CMPS" onClick={generateCMPS}/>            
               <AddButton onClick={()=>setOpen(true)} title={"Add Teacher"}/>                      */}
               <Button type='secondary' title="Payment History ➤" onClick={()=>{
                           router.push('/teacher/payment-history')
                          }}/>
         </div>
         <div className='flex md:hidden'>
         <SearchInput/>
         </div>
      <div className='overflow-x-auto'>
      <table className="w-min min-w-full text-sm text-left rtl:text-right text-gray-400 bg-gray-800">
        <thead className="text-xs uppercase bg-gray-700">
          <tr>
              {columns?.map((item,index)=><th key={item} scope="col" className="px-6 py-3">
                {/* {index===0?
                <div className='flex item-center gap-5 w-76'>
                  <CheckBox checked={isAllSelected||(searchData.length>0&&searchData.length===selectedTeachers.length)} onChange={(e)=>{
                    setIsAllSelected(e.target.checked);
                    if(e.target.checked){
                    setSelectedTeachers(
                      searchData
                        ?.map((item2: TeacherDTO) => item2._id)
                        .filter((id): id is string => id !== undefined) || []
                    );
                    }
                    else{
                      setSelectedTeachers([]);
                    }                                   
                  }}/>
                  <p> {item}</p>
                </div>
                : */}
              <p className='whitespace-nowrap'>{item}</p>
              </th >)}
          </tr>
        </thead>
        <tbody>
          {loading?
            <tr>
              <td colSpan={12}><Loader/></td>
            </tr>:
            searchData.length===0?
            <tr>
              <td colSpan={12}>
                <div className="flex items-center justify-center w-full text-center h-20">
                  <p>No data found!</p>
              </div>
              </td>
            </tr>          
            :
          searchData?.map((item:TeacherDTO)=>{
            return(
              <tr key={item._id} style={{borderBottom:'1px solid gray'}}>
                <td className="px-6 py-4 cursor-pointer flex items-center gap-3 font-semibold text-blue-300 transition hover:underline" >
                    <div className='flex items-center gap-5'>
                      {/* <CheckBox checked={selectedTeachers?.includes(item?._id)} onChange={(e)=>{
                        if(e.target.checked){
                            handleCheckedTeachers(item?._id,'add');
                        }
                        else
                        {
                            handleCheckedTeachers(item?._id,'remove');
                        }                       
                      }}/> */}
                      <div onClick={()=>{
                        router.push(`/teacher/${item._id}`);
                      }} className='flex gap-2 items-center'>
                         <div className='w-10 h-10 relative'>
                              <Image src={item?.profileImage||'/user_icon.png'} alt={item.name}
                              fill={true}
                              className='rounded-full'
                              unoptimized
                              />
                         </div>
                      <p className='whitespace-nowrap text-sm'> {item.name}</p>
                      <FaHandPointRight size={20}/>
                      </div>
                    </div>               
                </td>
                <td className="px-6 py-4">{item.gender}</td>
                  <td className="px-6 py-4">{item.email}</td>
                <td className="px-6 py-4 whitespace-nowrap">{item.phone}</td>
                <td className="px-6 py-4">{item.monthly_salary}</td>             
                <td className="px-6 py-4">{item.due_salary|0}</td>                
                <td className="px-6 py-4 flex items-center gap-2">
                  <EditButton onClick={()=>{setIsEdit(true);
                    setEditParam(item);
                  }}/>
                  <DeleteButton onClick={()=>{
                    setIsDelete(true);
                    setDeleteParam({name:item?.name, id:item?._id});
                  }}/>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
      </div>
       <AddTeacherModal open={open} type={"add"} setOpen={setOpen} getTeachers={getTeachers} editParam={null}/>
       <AddTeacherModal open={isEdit} type='edit' setOpen={setIsEdit} getTeachers={getTeachers} editParam={editParam}/>
       <DeleteTeacher open={isDelete} setOpen={setIsDelete} deleteParam={deleteParam} getTeachers={getTeachers}/>
       {/* <ConfirmModal
        title="Clear Dues"
        open={clearDueModal}
        onConfirm={handleClearDues}
        setOpen={setClearDueModal}
        loading={loading}
        >
          <p className="text-gray-800 self-center">You are sure, you want to clear dues for  the seleted students?</p>
       </ConfirmModal> */}
    </div>
  )
}





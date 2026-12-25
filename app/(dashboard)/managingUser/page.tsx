
'use client'
import React, { useEffect, useState } from 'react'
import { SearchInput } from './../../../components/SearchInput';
import { AddButton, DeleteButton, EditButton } from './../../../components/Button';
import axios from 'axios';
import Loader from './../../../components/Loader/Loader';
import { useDebounce } from './../../../components/customHooks/useDeboune';
import { ManagingUserDTO } from '@/types';
const DeleteManagingUser =React.lazy(()=>import('./deleteManagingUser'));
const AddManagingUserModal=React.lazy(()=>import('./addManagingUser'))
const columns=["Name","Gender", "email", "Phone","Role","Action",];
type DeleteDTO={
  name:string,
  id:string|undefined
}
export default function ManagingUser() {
  const [open, setOpen]=useState<boolean>(false);
  const [managingUsersData, setmanagingUsersData]=useState([]);
  const [isEdit, setIsEdit]=useState(false);
  const [isDelete, setIsDelete]=useState(false);
  const [deleteParam, setDeleteParam]=useState<DeleteDTO|null>(null);
  const [editParam, setEditParam]=useState<ManagingUserDTO|null>(null);
  const [searchKey, setSearchKey]=useState('');
  const [loading, setLoading]=useState(true);
   const {debounceFetch, searchedData:searchData}=useDebounce(managingUsersData, ['name']);
  const getManagingUsers=()=>{
     axios.get('/api/managingUser')
    .then(res=>{
      if(res){
        setmanagingUsersData(res?.data);
        setLoading(false);
      }
    })
    .catch(error=>{
      console.log(error);
      setLoading(false);
    })
  }
  useEffect(()=>{
   getManagingUsers();
  },[]);
  const handleChange=(value:string)=>{
        setSearchKey(value);
        debounceFetch(value);
    };
  return (
    <div className='w-full flex text-black flex-col gap-2' >
      <div className='flex items-center justify-between'>
         <h1 className='text-2xl font-semibold text-white'>Managing Users</h1>
         <div className='hidden md:flex items-center gap-5'>
              <SearchInput />
               <AddButton onClick={()=>setOpen(true)} title={"Add Managing User"}/>                     
         </div>
      </div>
       <div className='flex md:hidden items-center gap-5'>
              <SearchInput />
               <AddButton onClick={()=>setOpen(true)} title={"Add Managing User"}/>                     
         </div>     
      <div className='overflow-x-auto'>
      <table className="w-full text-sm text-left rtl:text-right text-gray-400 bg-gray-800">
        <thead className="text-xs uppercase bg-gray-700">
          <tr>
              {columns?.map(item=><th key={item} scope="col" className="px-6 py-3">{item}</th >)}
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
        searchData?.map((item:ManagingUserDTO)=>{
            return(
              <tr key={item._id} style={{borderBottom:'1px solid gray'}}>
                <td className="px-6 py-4 cursor-pointer" >{item.name}</td>
                <td className="px-6 py-4">{item.gender}</td>
                  <td className="px-6 py-4">{item.email}</td>
                <td className="px-6 py-4">{item.phone}</td>
                <td className="px-6 py-4">{item.role}</td>                                          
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
       <AddManagingUserModal open={open} type={"add"} setOpen={setOpen} getManagingUsers={getManagingUsers} editParam={null}/>
       <AddManagingUserModal open={isEdit} type='edit' setOpen={setIsEdit} getManagingUsers={getManagingUsers} editParam={editParam}/>
       <DeleteManagingUser open={isDelete} setOpen={setIsDelete} deleteParam={deleteParam} getManagingUsers={getManagingUsers}/>
    </div>
  )
}





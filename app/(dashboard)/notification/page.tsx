'use client'
import React, {useState } from 'react'
import { SearchInput } from '../../../components/SearchInput';
import { DeleteButton } from '../../../components/Button';
import axios from 'axios';
import Loader from '../../../components/Loader/Loader';
import { useDebounce } from '../../../components/customHooks/useDeboune';
import Notification from '../../../components/Notification/Notifcation';
import { ErrorMessage } from '../../../utility/errorMessage';
import { NotificationDTO } from '@/types';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { ConfirmModal } from '@/components/confirmModal/ConfirmModal';
const columns=["Name","Phone","Message","Date","Action"];
export default function NotificationTable() {
  const [searchKey,setSearchKey]=useState('');
  const [confirmDelete, setConfirmDelete]=useState(false);
  const [deleteId, setDeleteId]=useState('');
   const getNotifications=async()=>{
    const res=await axios.get('/api/notifications');
    return res.data;
  }
  const {data,isLoading:loading, isError }=useQuery({
    queryKey:['notifications'],
    queryFn:getNotifications,
    staleTime:60*1000,
  })
  const queryclient=useQueryClient();
  const {debounceFetch, searchedData}=useDebounce(data as NotificationDTO[], ['name']);
 
  const handleChange=(value:string)=>{
    setSearchKey(value);
    debounceFetch(value);
  }
  const deleteNotification=async()=>{
    try{
      await axios.delete(`/api/notifications?id=${deleteId}`);
      Notification.success("Notification deleted");
      queryclient.invalidateQueries({queryKey:['notifications']});
    }
    catch(err){
      ErrorMessage(err);
    }
    finally{
      setConfirmDelete(false);
    }
  }
  return (
    <div className='w-full flex text-black flex-col gap-2'>
      <div className='flex items-center justify-between'>
        <h1 className='text-2xl font-semibold text-white'>Notifications</h1>
        <div className='flex items-center gap-5'>
          <SearchInput/>
        </div>
      </div>
      <div className='overflow-x-auto'>
        <table className="w-full text-sm text-left text-gray-400 bg-gray-800">
          <thead className="text-xs uppercase bg-gray-700 text-gray-400">
            <tr>
              {columns.map(item=>(
                <th key={item} className="px-6 py-3">{item}</th>
              ))}
            </tr>
          </thead>
          <tbody>
          {loading ?
          <tr>
            <td colSpan={10}><Loader/></td>
          </tr>
          :
          searchedData.length===0 ?
          <tr>
            <td colSpan={10}>
              <div className="flex items-center justify-center h-20">
                No data found
              </div>
            </td>
          </tr>
          :
          searchedData.map(item=>(
            <tr key={item._id} style={{borderBottom:'1px solid gray'}}
            onClick={async()=>{
              if(!item.read){
                await axios.patch(`/api/notifications/mark-read?id=${item._id}`);
                getNotifications(); // refresh table
              }
            }}
            >
              <td className="px-6 py-4">
                {item.name}
                {!item.read && <span className="ml-2 w-2 h-2 bg-red-500 rounded-full inline-block" title="New"/>}
              </td>
              <td className="px-6 py-4">{item.phone}</td>
              <td className="px-6 py-4">{item.message}</td>
              <td className="px-6 py-4">
                {item.createdAt ? new Date(item.createdAt).toLocaleString() : "-"}
              </td>
              <td className="px-6 py-4 flex gap-2">
                <DeleteButton
                  onClick={()=>{setDeleteId(item?._id??'');
                    setConfirmDelete(true);
                  }}
                />
              </td>
            </tr>
          ))}
          </tbody>
        </table>
      </div>
       <ConfirmModal
        open={confirmDelete}
        setOpen={setConfirmDelete}
        onConfirm={()=>deleteNotification()}
        title={"Confirm Delete"}
        loading={loading}
        >            
        <p>You are sure, you want to delete this notification?</p>             
        </ConfirmModal>
    </div>
  )
}
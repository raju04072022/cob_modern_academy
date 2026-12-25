'use client'
import React, { useEffect, useState, useCallback } from 'react'
import { SearchInput } from './../../../components/SearchInput'
import { AddButton, DeleteButton, EditButton } from './../../../components/Button'
import axios from 'axios'
import Loader from './../../../components/Loader/Loader'
import { useDebounce } from './../../../components/customHooks/useDeboune'
import { NoticeItem } from '@/types'
const AddNoticeModal = React.lazy(()=>import('./addNotice'));
const DeleteNotice = React.lazy(()=>import('./deleteNotice'));
export default function Notice() {
  const [noticeData, setNoticeData] = useState<NoticeItem[]>([])
  const [searchKey, setSearchKey] = useState('')
  const [modal, setModal] = useState({
    add: false,
    edit: false,
    delete: false,
  })
  const [editParam, setEditParam] = useState<NoticeItem | null>(null)
  const [deleteParam, setDeleteParam] = useState<{ name: string; id: string }>({
    name: '',
    id: '',
  })
  const [loading, setLoading]=useState(true);
  const {debounceFetch, searchedData}=useDebounce(noticeData, ['title']);
  const getNotice = useCallback(async () => {
    try {
      const res = await axios.get('/api/notice')
      setNoticeData(res.data || []);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching notices:', error);
      setLoading(false);
    }
  }, [])
  useEffect(() => {
    getNotice()
  }, [getNotice])
  const handleEdit = (item: NoticeItem) => {
    setEditParam(item)
    setModal((m) => ({ ...m, edit: true }))
  }
  const handleDelete = (item: NoticeItem) => {
    setDeleteParam({ name: item.title, id: item._id })
    setModal((m) => ({ ...m, delete: true }))
  }
  const handleChange=(value:string)=>{
        setSearchKey(value);
        debounceFetch(value);
    };
  return (
    <div className="w-full flex text-black flex-col gap-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-white">Notice</h1>
        <div className="md:flex items-center gap-5 hidden">
          <SearchInput />
          <AddButton
            onClick={() => setModal((m) => ({ ...m, add: true }))}
            title="Add Notice"
          />
        </div>
      </div>
      <div className="md:hidden items-center gap-5 flex">
          <SearchInput />
          <AddButton
            onClick={() => setModal((m) => ({ ...m, add: true }))}
            title="Add Notice"
          />
        </div>
      {/* Notice List */}
      <div className="flex flex-col gap-5 overflow-y-auto h-[77vh]">
         {loading?                
          <Loader/>:             
          searchedData&&searchedData?.length > 0 ? (
          searchedData?.map((item) => (
            <div
              key={item._id}
              className="flex md:flex-row flex-col gap-5 box-shadow-md p-5 rounded-md border border-gray-400 bg-gray-800"
            >
              <div className="relative p-2 md:w-40 w-max md:h-40 bg-gray-700 flex justify-center items-center">
                <p className="text-white">{item.date}</p>
              </div>
              <div className="flex flex-col gap-3 grow">
                <p className="text-white">{item.title}</p>
                {item.file && (
                  <a
                    href={item.file}
                    className="text-sm ml-3 font-normal text-blue-400 underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View File
                  </a>
                )}
                <div className="mt-auto flex items-center gap-5 justify-end">
                  <EditButton onClick={() => handleEdit(item)} />
                  <DeleteButton onClick={() => handleDelete(item)} />
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-200">No notices found.</p>
        )}
      </div>
      {/* Modals */}
      <AddNoticeModal
        open={modal.add}
        type="add"
        setOpen={(v) => setModal((m) => ({ ...m, add: v }))}
        getNotice={getNotice}
        editParam={{}}
      />
      <AddNoticeModal
        open={modal.edit}
        type="edit"
        setOpen={(v) => setModal((m) => ({ ...m, edit: v }))}
        getNotice={getNotice}
        editParam={editParam || {}}
      />
      <DeleteNotice
        open={modal.delete}
        setOpen={(v) => setModal((m) => ({ ...m, delete: v }))}
        deleteParam={deleteParam}
        getNotice={getNotice}
      />
    </div>
  )
}

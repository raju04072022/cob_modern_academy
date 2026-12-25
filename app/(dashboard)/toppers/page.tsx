"use client";
import React, { useCallback, useEffect, useState, } from "react";
import { SearchInput } from "@/components/SearchInput";
import { AddButton, DeleteButton, EditButton } from "@/components/Button";
import axios from "axios";
const AddTopperModal= React.lazy(()=>import("./addToppers"));
const DeleteTopper= React.lazy(()=>import("./deleteToppers"));
import Image from "next/image";
import Loader from "@/components/Loader/Loader";
import { useDebounce } from "@/components/customHooks/useDeboune";
import { Topper } from "@/types";
type ModalDTO={
   add: boolean;
    edit: boolean;
    delete: boolean;
}
export default function Toppers() {
  const [toppersData, setToppersData] = useState<Topper[]>([]);
  const [searchKey, setSearchKey] = useState("");
  const [modal, setModal] = useState<ModalDTO>({ add: false, edit: false, delete: false });
  const [editParam, setEditParam] = useState<Topper | null>(null);
  const [deleteParam, setDeleteParam] = useState<{ name: string; id: string }>({
    name: "",
    id: "",
  });
  const [loading, setLoading]=useState(true);
  const {debounceFetch, searchedData:searchData}=useDebounce(toppersData,['name']);
  const getToppers = useCallback(async () => {
  setLoading(true); // optional
  try {
    const res = await axios.get("/api/topper");
    setToppersData(res.data);
  } catch (error) {
    console.error("Failed to fetch toppers:", error);
  } finally {
    setLoading(false);
  }
}, []);
  useEffect(() => {
    getToppers();
  }, [getToppers]);
const handleChange=(value:string)=>{
        setSearchKey(value);
        debounceFetch(value);
    };
  return (
    <div className="w-full flex text-black flex-col gap-5">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-white">Toppers</h1>
        <div className="hidden items-center gap-5 md:flex">
          <SearchInput />
          <AddButton onClick={() => setModal((m) => ({ ...m, add: true }))} title="Add Toppers" />
        </div>
      </div>
      <div className="flex items-center gap-5 md:hidden">
          <SearchInput />
          <AddButton onClick={() => setModal((m) => ({ ...m, add: true }))} title="Add Toppers" />
        </div>
      {/* Grid */}
       {
        loading?                
        <Loader/>: 
        searchData.length === 0 ? (
          <p className="text-gray-400 col-span-2 text-center">No toppers found.</p>
        ) : 
      <div className="grid md:grid-cols-2 gap-5 overflow-y-auto h-[77vh]">     
          {searchData.map((item) => (
            <TopperCard
              key={item._id}
              item={item}
              onEdit={() => {
                setEditParam(item);
                setModal((m) => ({ ...m, edit: true }));
              }}
              onDelete={() => {
                setDeleteParam({ name: item.name, id: item._id });
                setModal((m) => ({ ...m, delete: true }));
              }}
            />
          ))
        }
      </div>}
      {/* Modals */}
      <AddTopperModal
        open={modal.add}
        type="add"
        setOpen={(v) => setModal((m) => ({ ...m, add: v }))}
        getToppers={getToppers}
        editParam={{}}
      />
      <AddTopperModal
        open={modal.edit}
        type="edit"
        setOpen={(v) => setModal((m) => ({ ...m, edit: v }))}
        getToppers={getToppers}
        editParam={editParam || {}}
      />
      <DeleteTopper
        open={modal.delete}
        setOpen={(v) => setModal((m) => ({ ...m, delete: v }))}
        deleteParam={deleteParam}
        getToppers={getToppers}
      />
    </div>
  );
}

/* ------------------------------
   Extracted Card Component
-------------------------------- */
function TopperCard({
  item,
  onEdit,
  onDelete,
}: {
  item: Topper;
  onEdit: () => void;
  onDelete: () => void;
}) {
  return (
    <div className="flex md:flex-row flex-col h-max gap-5 box-shadow-md p-5 rounded-md border border-gray-400 bg-gray-800">
      <div className="relative md:w-1/2 h-50 md:h-80">
        <Image alt={item.name} src={item.image} fill className="object-cover rounded-md" />
      </div>
      <div className="flex md:w-1/2 flex-col gap-3">
        <h2 className="font-semibold text-gray-400">
          {item.name}
          <span className="text-sm ml-3 font-normal text-gray-200">{item.class}</span>
          <span className="text-sm ml-3 font-normal text-gray-300">{item.marks}</span>
        </h2>
        <p className="text-gray-400">{item.description}</p>
        <div className="mt-auto flex items-center gap-5 justify-end">
          <EditButton onClick={onEdit} />
          <DeleteButton onClick={onDelete} />
        </div>
      </div>
    </div>
  );
}

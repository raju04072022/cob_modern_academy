import { create } from "zustand";

interface NavDTO{
    isModelOpen:boolean,
    setIsModelOpen:(val:boolean)=>void
}
export const useNavStore=create<NavDTO>((set)=>({
    isModelOpen:false,
    setIsModelOpen:(val:boolean)=>set({isModelOpen:val})
}))
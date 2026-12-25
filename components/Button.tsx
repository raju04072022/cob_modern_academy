import { ReactNode } from "react"

export const EditButton=({
  onClick,
  title="Edit"
}:{
  onClick:()=>void,
  title?:string,

})=>{
  return(
    <button onClick={onClick} className='px-3 py-1 bg-green-600 rounded-md text-white cursor-pointer'>{title}</button>
  )
}
export const DeleteButton=({onClick}:{onClick:()=>void})=>{
  return(
    <button onClick={onClick} className='px-3 py-1 bg-red-600 rounded-md text-white cursor-pointer'>Delete</button>
  )
}
export const AddButton=({onClick, title}:{onClick:()=>void, title:string})=>{
  return(
    <button onClick={onClick} className='md:px-5 px-3 py-2 whitespace-nowrap md:text-base text-sm bg-blue-600 rounded-md text-white cursor-pointer'>{title?title:'Add Student'}</button>
  )
}
export const Button=({onClick, title, type="primary",cssClass='md:px-5 px-3 py-2 md:text-base text-sm', disabled}:{onClick:()=>void, title:string|ReactNode, type?:string, disabled?:boolean, cssClass?:string})=>{
    return(<button
    onClick={onClick}
    disabled={disabled}
     className={`${cssClass} h-max ${type==='secondary'?'bg-gray-200 text-blue-600 border-blue-600 border':'bg-blue-600 text-white'} rounded-md cursor-pointer transition hover:scale-105 whitespace-nowrap`}
     >{title}</button>
    )
}
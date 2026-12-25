'use client'
import React, { ReactNode } from 'react'
import Modal from '../modal/Modal';
import { useNavStore } from '@/store/navStore';

const NavModelPublic = ({children}:{children:ReactNode}) => {
    const {setIsModelOpen,isModelOpen}=useNavStore();
     
  return (
     <Modal
          width='100vw'
          title={"Navigation Menu"}
          open={isModelOpen}
          onCancel={()=>{ setIsModelOpen(false)}}
          onOk={()=>{
            setIsModelOpen(false); 
          }}
          footer={false}
         
          >
        {children}
    
          </Modal>
  )
}

export default NavModelPublic
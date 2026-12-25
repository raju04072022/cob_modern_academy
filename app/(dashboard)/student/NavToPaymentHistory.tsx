'use client'
import { Button } from "@/components/Button"
import { useRouter } from "next/navigation";
export default function NavToPaymentHistory(){
      const router=useRouter();
    return (
        <Button type='secondary' title="Payment History ➤" onClick={()=>{
                  router.push('/student/payment-history')
                }}/>   
    )

}
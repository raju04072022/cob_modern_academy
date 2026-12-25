
import { FaPhone, FaEnvelope } from "react-icons/fa";
import { instituteInfo } from "../../constant";


export default function ContactForm(){
    const formatted=[
        {
            title:'Phone',
            value:instituteInfo.phone,
            icon:<FaPhone size={20}/>,
            link:'',
        },
        {
            title:'Email',
            value:instituteInfo?.email,
            icon:<FaEnvelope size={20}/>,
            link:'',
        },
        {
            title:'Whatsapp',
            value:instituteInfo?.phone?.split(',')[0],
            icon:<FaPhone size={20}/>,
            link:'',
        },
        
        
    ]
    return(
        
        <div className="grid grid-cols-1 gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-2 sm:p-6 lg:grid-cols-3 lg:gap-5">
           
            {formatted?.map((item)=>{
                return(
                    <div key={item.title}>
                    <div key={item.title} className="flex min-w-0 items-center gap-3 rounded-xl bg-slate-50 p-4 text-slate-800">
                        <div className="rounded-full border border-sky-100 bg-sky-50 p-3 text-sky-800">
                        {item.icon}
                        </div>
                        <div>
                            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{item.title}</p>
                            {item?.link?
                            <a href={item.value} className="text-blue-800 font-semibold">Kazi Nazrul Islam Vidyapith</a>
                            :<strong className="break-all text-sm sm:text-base">{item?.value}</strong>}
                        </div>
                       
                    </div>
                    </div>
                    
                )
            })}
        </div>
        
    )
}

import { redirect } from "next/navigation";
import { authOptions } from "../api/auth/[...nextauth]/authOptions";
import { getServerSession } from "next-auth";
import Header from "../../components/Header/Header";
import { Sider } from "../../components/Sider/Sider";
export default async function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>){ 
    const session=await getServerSession(authOptions);
 

  if (!session) {
    return redirect("/login");
  }
  return (
    
      <div className='h-screen box-border flex flex-col'>
              <Header/>
              <div className='flex flex-1'>
                <Sider/>
                <div className='md:w-5/6 w-full bg-gray-800 p-5 h-[92vh] overflow-y-auto'> {children}</div>         
              </div>      
          </div>
   
  );
}


import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
export default async function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>){ 
    
  return (
    <div className="flex flex-col h-max overflow-y-auto overflow-x-hidden w-full min-h-screen">
           <Header/>         
           {children}
           <Footer/>
    </div>
  );
}

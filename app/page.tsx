
import { getServerSession } from "next-auth/next";
import { AboutUs} from './../components/AboutUs/AboutUs'
import { Contact } from './../components/Contact/Contact';
import { Gallery } from './../components/Gallery/Gallery';
import { BannerHome } from './../components/Home/Home';
import { NewsFeed } from './../components/NewsFeed/NewsFeed';
import { OurTopper } from './../components/OurTopper/OurTopper';
import { redirect } from 'next/navigation';
import { Overview } from './../components/Overview/Overview';
import { authOptions } from './api/auth/[...nextauth]/authOptions';
import OurTeachers from "@/components/OurTeachers/OurTeachers";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";

export default async function Home() {
  const session=await getServerSession(authOptions);
  if(session){
    redirect('/dashboard');
  }
  return (
    <>
    <Header/>
    <BannerHome/>
    <NewsFeed/>
    <OurTopper/>
    <Gallery/>
     <AboutUs/>
    <OurTeachers/>
   
    <Overview/>
    <Contact/>
    <Footer/>
    </>
  );
}


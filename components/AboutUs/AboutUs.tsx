import Image from "next/image"
import { Title } from "../Title"
import { instituteInfo } from "@/constant"

export const AboutUs=()=>{
    return(
        <section className="mission-about mx-auto my-14 flex w-full max-w-[1440px] flex-col gap-4 px-5 md:my-24 md:gap-6 md:px-10 lg:px-16" id="about">
             <Title>আমাদের সম্পর্কে</Title>
             <p className="text-gray-700 leading-9">
                   {instituteInfo.name} একটি আদর্শ শিক্ষা প্রতিষ্ঠান, যার মূল লক্ষ্য হলো শিক্ষার্থীদের নৈতিকতা, শৃঙ্খলা ও আধুনিক শিক্ষার সমন্বয়ে গড়ে তোলা। আমরা বিশ্বাস করি, সঠিক দিকনির্দেশনা ও মানসম্মত শিক্ষাই একটি উজ্জ্বল ভবিষ্যতের ভিত্তি স্থাপন করে।

আমাদের প্রতিষ্ঠানে অভিজ্ঞ ও দক্ষ শিক্ষকবৃন্দের মাধ্যমে পাঠদান করা হয়। শিক্ষার্থীদের পাঠ্যসূচির পাশাপাশি নৈতিক শিক্ষা, প্রযুক্তিগত জ্ঞান এবং সহশিক্ষা কার্যক্রমেও সমান গুরুত্ব দেওয়া হয়। আমরা প্রতিটি শিক্ষার্থীর ব্যক্তিগত দক্ষতা ও প্রতিভা বিকাশে সচেষ্ট।
             </p>
            <h2 className="text-gray-700 font-semibold text-xl mt-5">মিশনের বৈশিষ্ট ও লক্ষ্যঃ –</h2>
                <p className="text-gray-700 leading-9">
                ১।  এই মিশন সম্পূর্ণ আবাসিক ও আধুনিক ব্যবস্থাপ্নায় সুসজ্জিত। 
                </p>
                <p className="text-gray-700 leading-9">
                ২। এখানে , পঞ্চম থেকে দশম শ্রেণী পর্যন্ত পশ্চিম মধ্যসিক্ষা পর্ষদের পাঠ্যক্রম অনুসারে এবং একাদশ ও দ্বাদশ শ্রেণীতে উচ্চমাধ্যমিক শিক্ষা সংসদের পাঠ্যক্রম অনুসারে পঠন – পাঠন করানো  হয়। 
                </p>
                <p className="text-gray-700 leading-9">
                ৩। শিক্ষার্থীদের সাপ্তাহিক, মাসিক, ও তিনটি পর্যায়ক্রমিক পরীক্ষার মাধ্যমে মূল্যায়ন করা হয়। 
                </p>
                <p className="text-gray-700 leading-9">
                ৪। প্রতিটি শ্রেণীতে আরবী বিষয়টি আবশ্যিক। 
                </p>
                <p className="text-gray-700 leading-9">
                ৫। শিক্ষকগণের কড়া নজরদারির মাধ্যমে ছাত্রদের প্রত্যাহিক নিজস্ব পঠন – পাঠন। 
                </p>
                <p className="text-gray-700 leading-9">
                ৬। ছাত্রদের পাঁচ ওয়াক্ত নামাজ কায়েম করা এবং কোরান শিক্ষা বাধ্যতামূলক। 
                </p>
                <p className="text-gray-700 leading-9">
                ৭। ছাত্রদের মানসিক , শারীরিক বিকাশের জন্য স্পোর্টস, সাংস্কৃতিক অনুস্টান আয়জন। 
                </p>
                <p className="text-gray-700 leading-9">
                ৮। ছাত্রদের ‘মেন্টাল কাউন্সেলিং এর মাধ্যমে দায়িত্ব বোধ সম্পন্ন , আত্মবিশ্বাসী, সৎ চরিত্রবান সুনাগরিক হয়ে ওঠার শিক্ষা প্রদান। 
                </p>
                <p className="text-gray-700 leading-9">
                ৯। প্রকৃত পক্ষে দক্ষ ও অভিজ্ঞ শিক্ষক মণ্ডলীর দ্বারা সম্পূর্ণ বৈজ্ঞানিক ভিত্তিতে পঠন – পাঠন। 
                </p>
                <p className="text-gray-700 leading-9">
                ১০। ছাত্রদের পড়াশুনা সংক্রান্ত অভিভাবক – অভিভাবিকা গনের সঙ্গে নিয়মিত যোগাযোগ।
                </p>
                <p className="text-gray-700 leading-9">
                ১১। সি.সি ,টিভির মাধ্যমে  ছাত্রদের দিবা – রাত্রি পূর্ণসমায়ের  নিরাপত্তার নজর দারির ব্যবস্থা।
                </p>           
            
            <div className="flex flex-col gap-6 md:mt-6 md:flex-row md:gap-8">
                <div className="relative h-72 overflow-hidden rounded-2xl shadow-lg transition duration-300 hover:-translate-y-1 md:h-[420px] md:w-1/3">
                     <Image
                     className="rounded-2xl object-cover"
                     src='/general_sec2.jpeg'
                     alt='/general_sec2.jpg'
                     fill={true}
                     sizes="(max-width: 768px) 100vw, 33vw"
                     />
                </div>
               <div className="flex w-full flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 md:w-2/3">
               <h2 className="text-center text-xl font-semibold text-slate-800">General Secretary Desk</h2>
                    <p className="text-sm leading-8 text-sky-900 sm:text-base sm:leading-9">
                  “আস্সালামু আলাইকুম ওয়া রহমাতুল্লাহি ওয়া বারাকাতুহু&quot;<br/>

                  সম্মানিত সভাপতি মহোদয়, প্রিয় শিক্ষকবৃন্দ, অভিভাবক ও প্রিয় শিক্ষার্থীরা—সকলকে জানাই আন্তরিক শুভেচ্ছা ও অভিনন্দন। আজকের এই সুন্দর আয়োজন আমাদের সবার মিলিত প্রচেষ্টার ফল। একজন সাধারণ সম্পাদক হিসেবে আমি গর্ব অনুভব করছি যে আমরা ঐক্য ও শৃঙ্খলার মাধ্যমে এগিয়ে যাচ্ছি। আমাদের প্রতিষ্ঠানের মূল শক্তি হলো পারস্পরিক সহযোগিতা ও পারিবারিক বন্ধন। শিক্ষার পাশাপাশি নৈতিকতা ও মানবিক মূল্যবোধ গড়ে তোলাই আমাদের প্রধান লক্ষ্য। আমি সকল শিক্ষার্থীকে অধ্যবসায় ও সততার সাথে নিজেদের প্রস্তুত করার আহ্বান জানাই। শিক্ষকবৃন্দের অক্লান্ত পরিশ্রম আমাদের সাফল্যের মূল ভিত্তি। অভিভাবকদের সহযোগিতা ছাড়া এই অগ্রযাত্রা সম্ভব নয়। আসুন, আমরা সকলে মিলে একটি উজ্জ্বল ও সফল ভবিষ্যৎ গড়ে তুলি। সবাইকে ধন্যবাদ, আল্লাহ আমাদের সহায় হোন।

                    </p>
                    <div className="ml-auto flex flex-col text-right text-sm font-semibold text-slate-500">
                        <p>ধন্যবাদান্তে,</p>
                        <p className="font-semibold"> সম্পাদক</p>
                        <p>{instituteInfo.name}</p>
                    </div>
                    </div>
                
            </div>
            <div className="flex flex-col gap-6 md:flex-row md:gap-8">
               
               <div className="flex w-full flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 md:w-2/3">
                  <h2 className="text-center text-xl font-semibold text-slate-800">Mission in Charge</h2>
              
                    <p className="text-sm leading-8 text-emerald-900 sm:text-base sm:leading-9">
                  কোচবিহার মডার্ন অ্যাকাডেমির মিশন ইনচার্জের লক্ষ্য হলো সমাজে আধুনিক শিক্ষা, নৈতিকতা এবং মানবিক মূল্যবোধ ছড়িয়ে দেওয়া। তিনি শিক্ষার্থীদের সঠিক দিকনির্দেশনা দিয়ে তাদের উজ্জ্বল ভবিষ্যৎ গঠনে সহায়তা করেন। প্রতিষ্ঠানের বিভিন্ন শিক্ষামূলক ও সহশিক্ষামূলক কার্যক্রম সুষ্ঠুভাবে পরিচালনা করার দায়িত্ব তাঁর ওপর থাকে। তিনি শিক্ষার্থীদের মানসম্মত শিক্ষা প্রদানের পাশাপাশি তাদের নৈতিক চরিত্র গঠনে গুরুত্ব দেন। শিক্ষক, শিক্ষার্থী ও অভিভাবকদের মধ্যে সুসম্পর্ক, ঐক্য ও সহযোগিতার মনোভাব গড়ে তোলাও তাঁর গুরুত্বপূর্ণ কাজ। তিনি শিক্ষার্থীদের শৃঙ্খলা, পরিশ্রম, সততা ও দায়িত্ববোধের শিক্ষা দিতে কাজ করেন। আধুনিক শিক্ষাব্যবস্থা ও যুগোপযোগী শিক্ষণ পদ্ধতির মাধ্যমে শিক্ষার মান উন্নত করার চেষ্টা করেন তিনি। প্রতিষ্ঠানের সার্বিক উন্নয়নের জন্য বিভিন্ন পরিকল্পনা গ্রহণ ও বাস্তবায়ন করেন। সমাজের সকল স্তরের মানুষের কাছে শিক্ষার আলো পৌঁছে দেওয়া এবং একটি আদর্শ শিক্ষাপ্রতিষ্ঠান গড়ে তোলাই তাঁর অন্যতম প্রধান লক্ষ্য।

                    </p>
                     <div className="ml-auto flex flex-col text-right text-sm font-semibold text-slate-500">
                       
                        <p>ধন্যবাদান্তে,</p>
                         <p className="font-semibold"></p>
                          <p className="font-semibold">Mission in Charge</p>
                        <p>{instituteInfo.name}</p>
                    </div>
                   
                </div>
                 <div className="relative h-72 overflow-hidden rounded-2xl shadow-lg transition duration-300 hover:-translate-y-1 md:h-[420px] md:w-1/3">
                     <Image
                     className="rounded-2xl object-cover"
                     src='/headmaster2.jpeg'
                     alt='/headmaster2.jpeg'
                     fill={true}
                     sizes="(max-width: 768px) 100vw, 33vw"
                     />
                 </div>
                
            </div>
        </section>
    )
}
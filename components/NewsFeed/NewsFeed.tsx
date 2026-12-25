
import { Title } from "../Title";

type MonthNumber =
  '01' | '02' | '03' | '04' | '05' | '06' |
  '07' | '08' | '09' | '10' | '11' | '12';

export function getFormattedDate() {
  const now = new Date();
  const monthNames = [
    "Jan",
    "Feb",
    "March",
    "April",
    "May",
    "June",
    "July",
    "Aug",
    "Sept",
    "Oct",
    "Nov",
    "Dec",
  ];

  return {
    monthName: monthNames[now.getMonth()],
    day: now.getDate(),
    year: now.getFullYear(),
  };
}

  const routines:Record<string, {day:string, url:string}|null>={
    sunday:null,
    monday:{
      day:'Monday',
      url:'/mon_routine.png'
    },
     tuesday:{
      day:'Tuesday',
      url:'/tues_routine.png'
    },
     wednesday:{
      day:'Wednesday',
      url:'/mon_routine.png'
    },
     thursday:{
      day:'Thursday',
      url:'/thurs_routine.png'
    },
     friday:{
      day:'Friday',
      url:'/friday_routine.png'
    },
     saturday:{
      day:'Saturday',
      url:'/sat_routine.png'
    },
  };

  export function getCurrentDay(): string {
  const days = [
    "sunday",
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
  ];

  const todayIndex = new Date().getDay(); // 0 = Sunday, 1 = Monday, ...
  return days[todayIndex];
}

const monthsMap: Record<MonthNumber, string> = {
  '01': 'Jan',
  '02': 'Feb',
  '03': 'March',
  '04': 'April',
  '05': 'May',
  '06': 'June',
  '07': 'July',
  '08': 'Aug',
  '09': 'Sept',
  '10': 'Oct',
  '11': 'Nov',
  '12': 'Dec',
};
type NewsDTO={
  title:string,
  date:string,
  file:string,
}
export const NewsFeed=async()=>{
    // const res=await fetch(`${process.env.NEXTAUTH_URL}/api/notice`);
    // const newsFeed=await res.json();

     const baseUrl = process.env.NEXTAUTH_URL||"http://localhost:3000";
    let newsFeed: NewsDTO[] = [];
    let loadError: string | null = null;
    try {
      const res = await fetch(`${baseUrl}/api/notice`, { cache: "no-store" });

      if (!res.ok) {
        loadError = "Failed to load notices.";
      } else {
        const responseData = await res.json();
        if (!Array.isArray(responseData)) {
          loadError = "No notices found.";
        } else {
          newsFeed = responseData;
        }
      }
    } catch (error) {
      console.log("error", error);
      loadError = "Something went wrong!";
    }

    if (loadError) {
      return <div>{loadError}</div>;
    }

if(newsFeed.length===0){
    return null;
  }
const day=getCurrentDay();
const date=getFormattedDate();
    return(
        <section className="mx-auto mt-14 flex w-full max-w-[1440px] flex-col gap-6 px-5 md:mt-24 md:gap-9 md:px-10 lg:px-16" id="news">
            <Title>NOTICE</Title>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
                {newsFeed&&newsFeed?.map((item:NewsDTO,index:number)=>{
                    const format=item?.date?.split('-');
                    const day=format?.[2];
                   const month = monthsMap[format?.[1] as MonthNumber];
                     const year=format?.[0];
                    return(
                        <article key={index} className="flex items-center gap-4 rounded-2xl border border-slate-200 border-l-4 border-l-pink-500 bg-white p-4 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg sm:gap-5 sm:p-5">
                            <div className="flex h-[74px] w-[74px] shrink-0 flex-col items-center justify-center rounded-2xl bg-sky-50 text-center text-sky-900 sm:h-[82px] sm:w-[82px]">
                                <h3 className="text-2xl font-bold leading-none">{day}</h3>
                                <span className="mt-1 text-xs font-medium">{month+", "+year}</span>
                            </div>
                            <div className="min-w-0 flex-1">
                                <p className="text-sm leading-6 text-slate-700 sm:text-base">
                                    {item?.title}
                                    {item?.file? <a href={`${item?.file}`} className="ml-3 inline-flex font-semibold text-sky-700 underline decoration-sky-300 underline-offset-4 transition hover:text-sky-900">View notice</a>:
                                    <span className="ml-3 inline-flex rounded-full bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-700">New</span>
                                    }

                                </p>
                            </div>
                        </article>
                    )
                })}
            </div>
        </section>
    )
}
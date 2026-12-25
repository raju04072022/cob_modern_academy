
type Props={
    id:string,
    count:string,
    title:string,
    cssClass:string,
}
export default function OverviewCard({id, count, title, cssClass}:Props){

    return(
        <div
          id={id}
          className={`flex min-h-32 flex-1 flex-col items-center justify-center gap-3 rounded-2xl border border-white/15 bg-white p-3 text-center text-slate-800 shadow-lg transition duration-200 hover:-translate-y-1 hover:shadow-xl sm:min-h-40 sm:p-5 md:min-h-56`}
        >
          <h3 className="text-2xl font-bold text-sky-800 sm:text-4xl">{count}</h3>
          <span className="h-[3px] w-1/2 rounded-full bg-gradient-to-r from-pink-400 via-amber-300 to-emerald-400"></span>
          <strong className="text-xs tracking-wide text-slate-600 sm:text-sm">{title}</strong>
        </div>
    )
}
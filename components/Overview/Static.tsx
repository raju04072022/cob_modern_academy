import { instituteInfo } from "@/constant";
 export default function StaticOverview(){
    return(
        <>
          <h2 className="text-2xl font-semibold leading-tight text-white sm:text-3xl">WHY CHOOSE {instituteInfo?.name?.toUpperCase()}?</h2>
            <ul className="mt-7 flex list-disc flex-col gap-3 pl-5 text-sm leading-6 text-blue-50 sm:mt-9 sm:text-base sm:leading-7">
                <li> Top-rated Mission in Cooch Behar, known for academic excellence.</li>
                <li> Modern classrooms equipped with smart learning tools.</li>
                <li> Expert faculty dedicated to nurturing young minds.</li>
                <li> Comprehensive extracurricular activities including arts, sports, and STEM learning.</li>
                <li> Convenient location for parents in and around Cooch Behar.</li>
            </ul>
            <p className="mt-5 max-w-4xl text-sm leading-7 text-blue-100 sm:text-base">Join the growing community of parents choosing the best Mission in Cooch Behar for their children. Our streamlined admission process ensures a hassle-free experience. Seats are limited, so act now to secure your child&apos;s future.</p>
        </>
    )
}
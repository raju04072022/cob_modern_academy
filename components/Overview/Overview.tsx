
import StaticOverview from "./Static";
import DynamicOverview from "./Dynamic";

export const Overview = () => {
  return (
    <section id="why_aqsa" className="my-14 flex flex-col justify-between gap-8 bg-[#123b63] px-5 py-12 text-white shadow-inner sm:px-8 md:my-24 md:gap-12 md:px-12 md:py-16 lg:px-[max(4rem,calc((100vw-1312px)/2))]">   
      <StaticOverview/>
      <DynamicOverview/>
    </section>
  );
};

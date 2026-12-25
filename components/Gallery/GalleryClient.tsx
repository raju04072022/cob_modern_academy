// app/components/Gallery/GalleryClient.tsx
"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Carousel from "../Carousel/Carousel";
import { Title } from "../Title";
import Modal from "../modal/Modal";

type EventDTO = {
  title: string;
  id: string;
  image: string;
  description: string;
};

export function GalleryClient({ events }: { events: EventDTO[] }) {
  const [slides, setSlides] = useState<React.ReactNode[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<EventDTO | null>(null);
  const [isHover, setIsHover]=useState(false);

  useEffect(() => {
    const buildSlides = () => {
      const increment = window.innerWidth < 768 ? 1 : 3;
      const out: React.ReactNode[] = [];

      for (let i = 0; i < events.length; i += increment) {
        const chunk = events.slice(i, i + increment);
        out.push(
         <div key={`slide-${i}`} className="grid h-full min-w-full grid-cols-1 gap-5 px-1 pb-3 md:grid-cols-3 md:gap-6">
            {chunk.map((event, idx) => (
            
              <div
              onMouseEnter={()=>setIsHover(true)}
              onMouseLeave={()=>setIsHover(false)}
                key={`${event.id}-${idx}`}
                className="flex flex-col gap-4 overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg sm:p-5"
              >
                
                <div className="relative h-[220px] overflow-hidden rounded-xl bg-slate-100 sm:h-[260px]">
                  
                   <Image
                    src={decodeURIComponent(event.image)}
                    alt={event.title ?? "event image"}
                    className="rounded-md"
                    fill  
                    sizes="(max-width: 767px) 90vw, 30vw"
                    style={{ objectFit: "cover" }}
                                 
                    unoptimized
                  />
                </div>
                
                <h2 className="text-base font-semibold leading-6 text-slate-800">{event.title?.toLocaleUpperCase()}</h2>
                <p className="text-sm leading-6 text-slate-600">
                  {event.description?.slice(0, 120)}
                  {event.description && event.description.length > 120 ? "..." : ""}
                </p>

                {event.description && event.description.length > 120 && (
                  <button
                    aria-label={`Read more about ${event.title}`}
                    onClick={() => setSelectedEvent(event)}
                    className="self-start text-sm font-semibold text-sky-700 underline decoration-sky-300 underline-offset-4 transition hover:text-sky-900"
                  >
                    Read more
                  </button>
                )}
              </div>
            ))}
          </div>
        );
      }

      setSlides(out);
    };

    buildSlides();
    window.addEventListener("resize", buildSlides);
    return () => window.removeEventListener("resize", buildSlides);
  }, [events]);

  if (slides.length === 0) {
    // optional placeholder while first build runs
    return (
      <div className="mx-auto mt-14 flex w-full max-w-[1440px] flex-col gap-6 px-5 md:mt-24 md:gap-9 md:px-10 lg:px-16">
        <Title>EVENTS</Title>
        <div className="py-10 text-center">Loading...</div>
      </div>
    );
  }
  return (
    <section className="mx-auto mt-14 flex w-full max-w-[1440px] flex-col gap-6 px-5 md:mt-24 md:gap-9 md:px-10 lg:px-16">
      <Title>EVENTS</Title>
      <Carousel dataLength={slides.length} RenderedItem={slides} isHover={isHover || selectedEvent !== null}/>
      <Modal
        title={selectedEvent?.title ?? "Event details"}
        open={selectedEvent !== null}
        onCancel={() => setSelectedEvent(null)}
        width="720px"
        footer={false}
      >
        <p className="whitespace-pre-wrap text-sm leading-7 text-slate-700 sm:text-base">
          {selectedEvent?.description}
        </p>
      </Modal>
    </section>
  );
}

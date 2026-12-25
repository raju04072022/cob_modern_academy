// app/components/Gallery/Gallery.tsx
import { connectToDatabase } from "@/lib/mongoose";
import { GalleryClient } from "./GalleryClient";
import { Event } from "@/models/events";


type EventDTO = {
  title: string;
  id: string;
  image: string;
  description: string;
};

export const Gallery = async () => {
   let events:EventDTO[]=[];
    try {
       await connectToDatabase();
        const news = await Event.find().sort({_id:-1}).select('title image description _id');
       const formatted = news.map(event => {
         return {
         id:event._id.toString(),
         title:event.title,
         description:event.description,
         image: event.image
       }});
       events=formatted;
     } catch (err) {
       console.error(err);
     }

  if (!Array.isArray(events)) {
    return <div>No notices found.</div>;
  }
 
if(events.length===0){
    return null;
  }
 if(events.length===0){
    return null;
  }
  return <GalleryClient events={events} />;
};

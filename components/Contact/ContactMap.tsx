'use client'

import { useState } from "react";
import axios from "axios";
import Notification from "../Notification/Notifcation";

export default function ContactMap(){

  const [formData,setFormData]=useState({
    name:"",
    phone:"",
    message:""
  });

  const [loading,setLoading]=useState(false);

  const handleChange=(e:React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>)=>{
    const {name,value}=e.target;
    setFormData(prev=>({
      ...prev,
      [name]:value
    }))
  }

  const handleSubmit=async(e:React.FormEvent)=>{
    e.preventDefault();

    try{
      setLoading(true);

      await axios.post("/api/notifications",formData);

      Notification.success("Message sent successfully");

      setFormData({
        name:"",
        phone:"",
        message:""
      });

    }
    catch(error){
      console.log(error);
      alert("Failed to send message");
    }
    finally{
      setLoading(false);
    }
  }

  return(
    <div className="relative flex w-full flex-col items-stretch gap-6 transition lg:flex-row lg:gap-8">

      <form
        onSubmit={handleSubmit}
        className="flex w-full flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 lg:flex-1"
      >

        <h3 className="text-lg font-semibold text-slate-800 sm:text-xl">
          Send us a message directly
        </h3>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-slate-700">Name</label>
          <input
            required
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter the Name"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-sky-600 focus:ring-4 focus:ring-sky-100"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-slate-700">Phone</label>
          <input
            required
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter the Phone"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-sky-600 focus:ring-4 focus:ring-sky-100"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-slate-700">Message</label>
          <textarea
            required
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Enter the Message"
            className="h-40 w-full resize-y rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-sky-600 focus:ring-4 focus:ring-sky-100"
          />
        </div>

        <button
          disabled={loading}
          type="submit"
          className="w-max self-start cursor-pointer rounded-xl bg-sky-800 px-8 py-3 font-semibold text-white shadow-md transition duration-200 hover:-translate-y-0.5 hover:bg-sky-900 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Sending..." : "Submit"}
        </button>

      </form>

      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d114477.41401442523!2d89.25780082185868!3d26.280507505532693!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39e31db488cd822d%3A0x40e3281d99a3c4b2!2sCOOCHBEHAR%20MODERN%20ACADEMY!5e0!3m2!1sen!2sin!4v1798207696314!5m2!1sen!2sin"
        title="Map showing the mission's location"
        className="h-80 w-full rounded-2xl border border-slate-200 shadow-sm sm:h-96 lg:h-auto lg:min-h-[520px] lg:flex-1"
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>  

    </div>
  )
}
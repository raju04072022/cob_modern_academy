import { connectToDatabase } from "@/lib/mongoose";
import { Notification } from "@/models/notification";
import { NextRequest, NextResponse } from "next/server";

export async function PATCH(request: NextRequest) {
  const id = request.nextUrl.searchParams.get("id");
  if(!id) return NextResponse.json({message:"Id is required!"}, {status:400});

  try {
    await connectToDatabase();
    await Notification.findByIdAndUpdate(id, { read: true });
    return NextResponse.json({message:"Marked as read"}, {status:200});
  } catch (error) {
    console.log(error);
    return NextResponse.json({message:"Failed to mark as read"}, {status:500});
  }
}
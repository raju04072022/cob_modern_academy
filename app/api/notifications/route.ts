// app/api/notifications/route.ts

import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "../../../lib/mongoose";
import { Notification } from "@/models/notification";

type NotificationDTO = {
  name: string;
  phone: string;
  message: string;
};

const requiredFields: (keyof NotificationDTO)[] = [
  "name",
  "phone",
  "message",
];


// CREATE NOTIFICATION
export async function POST(request: NextRequest) {
  try {
    await connectToDatabase();

    const notificationData = await request.json();

    const missingFields = requiredFields.filter(
      (field) => !notificationData[field]
    );

    if (missingFields.length > 0) {
      return NextResponse.json(
        { message: `Missing fields: ${missingFields.join(", ")}` },
        { status: 400 }
      );
    }

    await Notification.create({...notificationData, read:false});

    return NextResponse.json(
      { message: "Notification has been created" },
      { status: 201 }
    );

  } catch (error) {
    console.error("Error creating notification:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}


// GET ALL NOTIFICATIONS
export async function GET() {
  try {
    await connectToDatabase();

    const notifications = await Notification.find().sort({ createdAt: -1 });

    return NextResponse.json(notifications, { status: 200 });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Failed to fetch notifications" },
      { status: 500 }
    );
  }
}


// DELETE NOTIFICATION
export async function DELETE(request: NextRequest) {

    
  const searchParams = request.nextUrl.searchParams;
  const id = searchParams.get("id");
   console.log("notificationnotification",id)

  if (!id) {
    return NextResponse.json(
      { message: "Id is required!" },
      { status: 400 }
    );
  }

  try {

    await connectToDatabase();

    const notification = await Notification.findOne({ _id: id });
   

    if (!notification) {
      return NextResponse.json(
        { message: "Notification not found!" },
        { status: 404 }
      );
    }

    await Notification.deleteOne({ _id: id });
    return NextResponse.json(
      { message: "Notification has been deleted!" },
      { status: 202 }
    );

  } catch (error) {

    console.log(error);

    return NextResponse.json(
      { message: "Failed to delete!" },
      { status: 500 }
    );
  }
}




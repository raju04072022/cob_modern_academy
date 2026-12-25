
import { connectToDatabase } from "@/lib/mongoose";
import { ManagingUser } from "@/models/managingUser";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";

export async function PATCH(request: NextRequest) {
  try {
    await connectToDatabase();
    const {email,password} = await request.json();
    if (!email||!password) {
    return NextResponse.json(
        { message: 'Missing required fields'},
        { status: 400 }
    );
    }
     const user = await ManagingUser.findOne({ email });
    if (!user) {
      return NextResponse.json({ message: "Email is not registered!" }, { status: 404 });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    await ManagingUser.findOneAndUpdate({email}, {email, password:hashedPassword});

    return NextResponse.json(
      {
        message: "Password has been updated",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error While updating  password:", error);
  }
}
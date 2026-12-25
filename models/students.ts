import { AddressDTO } from "@/types";
import mongoose, { Schema, Model, Document } from "mongoose";

const AddressSchema = new Schema(
  {
    village: { type: String },
    po: { type: String },
    ps: { type: String },
    district: { type: String },
    state: { type: String },
    pin: { type: String },
    country:{type: String},
  },
  { _id: false } // important for embedded documents
);

export interface IStudent extends Document {
  name: string;
  rollno: string;
  current_class: string;
  registration_fees: string;
  dob?:string,
  monthly_fees: string;
  address?: AddressDTO;
  phone: string;
  gender?: string;
  father_name?: string;
  mother_name?: string;
  section?:string;
  admission_date?:string,
}

const StudentSchema = new Schema<IStudent>(
  {
    name: { type: String, required: true },
    rollno: { type: String, required: true },
    current_class: { type: String, required: true },
    registration_fees: { type: String, required: true },
    monthly_fees: { type: String, required: true },
    address: { type: AddressSchema },
    phone: { type: String, required: true },
    gender: { type: String,  },
    father_name: { type: String },
    mother_name: { type: String },
    dob:{type:String,},
    section:{type:String,},
    admission_date:{type:String}

  },
  { timestamps: true }
);
StudentSchema.index(
  { current_class: 1, rollno: 1 },
  { unique: true }
);

// Typed model export (no union types)
export const Student: Model<IStudent> =
  mongoose.models.Student ||
  mongoose.model<IStudent>("Student", StudentSchema);

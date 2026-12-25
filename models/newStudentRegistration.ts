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

export interface INewStudentRegistration extends Document {
  name: string;
  phone: string;
  class: string;
  gender?: string;
  school?: string;
  father_name?: string;
  mother_name?: string;
  address?: AddressDTO;
  marks?: string;
  dob: string;
  father_ocupation?:string,
  mother_ocupation?:string,
  family_income?:string,
}

const NewStudentRegSchema = new Schema<INewStudentRegistration>(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    class: { type: String, required: true },
    gender: { type: String,  },
    school: { type: String, },
    father_name: { type: String },
    mother_name: { type: String },
    address: { type: AddressSchema },
    marks: { type: String },
    father_ocupation: { type: String },
    mother_ocupation: { type: String },
    family_income: { type: String },
    dob: { type: String, required:true },
  },
  { timestamps: true }
);

// Typed model export (✔ no union type, ✔ no default export)
export const NewStudentRegistration: Model<INewStudentRegistration> =
  mongoose.models.NewStudentRegistration ||
  mongoose.model<INewStudentRegistration>(
    "NewStudentRegistration",
    NewStudentRegSchema
  );

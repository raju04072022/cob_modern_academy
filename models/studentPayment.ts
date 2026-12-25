import mongoose, { Schema, Model, Document } from "mongoose";

export interface IStudentPayment extends Document {
  studentId: string;
  pay_month: string;
  monthly_fees: string;
  paid_amount: string;
  due_fees: string;
  pay_date: string;
  received_by:string,
  additional_fees?:string,
  additional_fees_description?:string,
  payment_id?:string,
  payment_mode?:string, 
  receipt_no:string,
  createdAt: Date;  // 👈 add this
  updatedAt: Date;  // 👈 optional but recommended
}

const StudentPaymentSchema = new Schema<IStudentPayment>(
  {
    studentId: { type: String, required: true },
    pay_month: { type: String, required: true },
    received_by: { type: String, required: true },
    monthly_fees: { type: String, required: true },
    paid_amount: { type: String, required: true },
    due_fees: { type: String, required: true },
    pay_date: { type: String, required: true },
    additional_fees:{type:String},
    additional_fees_description:{type:String},
    receipt_no:{type:String},
    payment_mode:{type:String},
    payment_id:{type:String},
  },
  { timestamps: true }
);

// Fully typed model export
export const StudentPayment: Model<IStudentPayment> =
  mongoose.models.StudentPayment ||
  mongoose.model<IStudentPayment>("StudentPayment", StudentPaymentSchema);

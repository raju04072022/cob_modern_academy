import mongoose, { Schema, model, models, Document } from "mongoose";

export interface ITeacherPayment extends Document {
  teacherId: mongoose.Types.ObjectId;
  pay_month: string;
  monthly_fees: string;
  paid_amount: string;
  due_fees: string;
  pay_date: string;
  receipt_no:string,
  additional_fees?:string,
  additional_fees_description?:string,
  payment_id?:string,
  layoff_amount?:string,
  payment_mode?:string, 
  createdAt: Date;  // 👈 add this
  updatedAt: Date;  // 👈 optional but recommended
}

const teacherPaymentSchema = new Schema<ITeacherPayment>(
  {
    teacherId: {
      type: Schema.Types.ObjectId,
      ref: "Teacher",
      required: true,
    },
    pay_month: {
      type: String,
      required: true,
    },
    monthly_fees: {
      type: String,
      required: true,
    },
    paid_amount: {
      type: String,
      required: true,
    },
    due_fees: {
      type: String,
      required: true,
    },
    pay_date: {
      type: String,
      required: true,
    },
    receipt_no:{
      type:String,
      required:true
    },
    additional_fees:{type:String},
    additional_fees_description:{type:String},
    payment_mode:{type:String},
    payment_id:{type:String},
    layoff_amount:{type:String},
  },
  {
    timestamps: true,
  }
);

export const TeacherPayment =
  (models.TeacherPayment as mongoose.Model<ITeacherPayment>) ||
  model<ITeacherPayment>("TeacherPayment", teacherPaymentSchema);

export default TeacherPayment;

import mongoose, { Schema, models, model, Document } from "mongoose";

export interface ITeacher extends Document {
  name: string;
  email: string;
  phone: string;
  gender: string;
  address: string;
  monthly_salary: string;
  profileImage?:string,
  qualification?:string,
  remarks?:string,
  subject?:string,

}

const teacherSchema = new Schema<ITeacher>({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true, // optional but recommended
  },
  phone: {
    type: String,
    required: true,
  },
  gender: {
    type: String,
    required: true,
  },
  address: {
    type: String,
    required: true,
  },
  qualification: {
    type: String,
  },
  subject: {
    type: String,
  },
  remarks: {
    type: String,
  },
  profileImage: {
    type: String,
  },
  monthly_salary: {
    type: String,
    required: true,
  },
});

export const Teacher =
  (models.Teacher as mongoose.Model<ITeacher>) ||
  model<ITeacher>("Teacher", teacherSchema);

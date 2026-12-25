import mongoose, { Schema, Model, Document } from "mongoose";

export interface IManagingUser extends Document {
  name: string;
  email: string;
  phone: string;
  gender: string;
  address: string;
  role: string;
  password: string;
  username: string;
}

const ManagingUserSchema = new Schema<IManagingUser>({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  gender: { type: String, required: true },
  address: { type: String, required: true },
  role: { type: String, required: true },
  password: { type: String, required: true },
  username: { type: String, required: true, unique: true },
});

// Typed model (no union, no default export)
export const ManagingUser: Model<IManagingUser> =
  mongoose.models.ManagingUser ||
  mongoose.model<IManagingUser>("ManagingUser", ManagingUserSchema);

import mongoose, { Schema, Model, Document } from "mongoose";

export interface INotification extends Document {
  name: string;
  phone: string;
  message: string;
  read: boolean; // <-- new
}

const NotificationSchema = new Schema<INotification>(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    message: { type: String, required: true },
    read: { type: Boolean, default: false }, // <-- default false
  },
  { timestamps: true }
);

export const Notification: Model<INotification> =
  mongoose.models.Notification ||
  mongoose.model<INotification>("Notification", NotificationSchema);
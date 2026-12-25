import mongoose, { Schema, Model, Document } from "mongoose";

export interface IEvent extends Document {
  title: string;
  description: string;
  image: string;
  date: string;
}

const EventSchema = new Schema<IEvent>({
  title: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String, default: "" },
  date: { type: String, required: true },
});

// Proper typed model export (no default export)
export const Event: Model<IEvent> =
  mongoose.models.Event || mongoose.model<IEvent>("Event", EventSchema);

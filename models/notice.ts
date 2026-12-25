import mongoose, { Schema, Model, Document } from "mongoose";

export interface INotice extends Document {
  title: string;
  file: string;
  date: string;
}

const NoticeSchema = new Schema<INotice>({
  title: { type: String, required: true },
  file: { type: String, default: "" },
  date: { type: String, required: true },
});

// Typed model export (no union, no default export)
export const Notice: Model<INotice> =
  mongoose.models.Notice || mongoose.model<INotice>("Notice", NoticeSchema);

import mongoose, { Schema, Document } from "mongoose";

export interface IAnswer extends Document {
  userId: string;
  content: string;
  createdAt: Date;
}

const AnswerSchema = new Schema<IAnswer>({
  userId: { type: String, required: true },
  content: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.Answer ||
  mongoose.model<IAnswer>("Answer", AnswerSchema);
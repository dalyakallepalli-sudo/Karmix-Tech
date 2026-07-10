import { Schema, model, Document, Types } from "mongoose";

export interface ICoverLetter extends Document {
  user: Types.ObjectId;
  resume?: Types.ObjectId;
  company: string;
  jobTitle: string;
  hiringManager?: string;
  jobDescription?: string;
  tone: "professional" | "formal" | "friendly";
  content: string;
  createdAt: Date;
  updatedAt: Date;
}

const CoverLetterSchema = new Schema<ICoverLetter>(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    resume: { type: Schema.Types.ObjectId, ref: "Resume" },
    company: { type: String, required: true },
    jobTitle: { type: String, required: true },
    hiringManager: String,
    jobDescription: String,
    tone: { type: String, enum: ["professional", "formal", "friendly"], default: "professional" },
    content: { type: String, required: true },
  },
  { timestamps: true }
);

export default model<ICoverLetter>("CoverLetter", CoverLetterSchema);

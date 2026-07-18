import { Schema, model, Document, Types } from "mongoose";

export interface IResume extends Document {
  user: Types.ObjectId;
  title: string;
  template: "classic" | "modern" | "minimal" | "professional" | "corporate" | "creative";
  content: Record<string, unknown>; // structured resume JSON (summary, experience, projects, skills, etc.)
  sourceProfileSnapshot?: Record<string, unknown>;
  atsScore?: number;
  jobDescription?: string;
  isAIGenerated: boolean;
  version: number;
  createdAt: Date;
  updatedAt: Date;
}

const ResumeSchema = new Schema<IResume>(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    title: { type: String, required: true, default: "Untitled Resume" },
    template: {
      type: String,
      enum: ["classic", "modern", "minimal", "professional", "corporate", "creative"],
      default: "modern",
    },
    content: { type: Schema.Types.Mixed, required: true },
    sourceProfileSnapshot: { type: Schema.Types.Mixed },
    atsScore: Number,
    jobDescription: String,
    isAIGenerated: { type: Boolean, default: false },
    version: { type: Number, default: 1 },
  },
  { timestamps: true }
);

export default model<IResume>("Resume", ResumeSchema);

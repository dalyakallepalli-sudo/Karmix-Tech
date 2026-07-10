import { Schema, model, Document } from "mongoose";

export interface ITemplate extends Document {
  name: string;
  slug: string;
  description?: string;
  previewImage?: string;
  isPremium: boolean;
}

const TemplateSchema = new Schema<ITemplate>(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: String,
    previewImage: String,
    isPremium: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default model<ITemplate>("Template", TemplateSchema);

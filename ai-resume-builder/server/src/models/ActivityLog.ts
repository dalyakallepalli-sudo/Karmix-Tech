import { Schema, model, Document, Types } from "mongoose";

export interface IActivityLog extends Document {
  user: Types.ObjectId;
  action: string;
  meta?: Record<string, unknown>;
  createdAt: Date;
}

const ActivityLogSchema = new Schema<IActivityLog>(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    action: { type: String, required: true },
    meta: { type: Schema.Types.Mixed },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

export default model<IActivityLog>("ActivityLog", ActivityLogSchema);

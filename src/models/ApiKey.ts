import mongoose, { Schema, Document } from "mongoose";

export interface IApiKey extends Document {
  name: string;
  keyHash: string;
  prefix: string;
  scopes: string[];
  lastUsedAt: Date | null;
  revoked: boolean;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

const ApiKeySchema = new Schema<IApiKey>(
  {
    name: { type: String, required: true },
    keyHash: { type: String, required: true, unique: true, index: true },
    prefix: { type: String, required: true },
    scopes: { type: [String], default: ["blogs:write"] },
    lastUsedAt: { type: Date, default: null },
    revoked: { type: Boolean, default: false },
    createdBy: { type: String, default: "" },
  },
  { timestamps: true }
);

export default mongoose.models.ApiKey ||
  mongoose.model<IApiKey>("ApiKey", ApiKeySchema);

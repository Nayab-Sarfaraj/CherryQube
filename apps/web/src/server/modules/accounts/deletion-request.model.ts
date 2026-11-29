import { Schema, model, models } from "mongoose";

export interface IDeletionRequest {
  email: string;
  reason?: string;
  status: "pending" | "processed";
  createdAt: Date;
  processedAt?: Date;
}

const deletionRequestSchema = new Schema<IDeletionRequest>(
  {
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    reason: {
      type: String,
      trim: true,
      maxlength: 1000,
    },
    status: {
      type: String,
      enum: ["pending", "processed"],
      default: "pending",
      index: true,
    },
    processedAt: {
      type: Date,
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: true },
  },
);

export const DeletionRequestModel =
  models.DeletionRequest ||
  model<IDeletionRequest>("DeletionRequest", deletionRequestSchema, "deletion_requests");

import { clerkClient } from "@clerk/nextjs/server";
import { connectDb } from "../../lib/db";
import { DeletionRequestModel } from "./deletion-request.model";
import { purgeAccount } from "./account.service";
import type { DeletionRequestInput } from "./deletion-request.schema";

export async function submitDeletionRequest(input: DeletionRequestInput) {
  await connectDb();
  const email = input.email.toLowerCase();

  // Record deletion request
  await DeletionRequestModel.create({
    email,
    reason: input.reason || undefined,
    status: "pending",
  });

  // Check if there is an active Clerk account matching this email and purge data
  try {
    const client = await clerkClient();
    const users = await client.users.getUserList({
      emailAddress: [email],
      limit: 1,
    });

    const user = users.data?.[0];
    if (user?.id) {
      await purgeAccount(user.id);
      await client.users.deleteUser(user.id);
      await DeletionRequestModel.updateMany(
        { email, status: "pending" },
        { status: "processed", processedAt: new Date() },
      );
    }
  } catch (err) {
    // We log/ignore here so the request is safely queued for manual review
    // if automatic Clerk deletion encountered any rate-limit or error
    console.error("Auto-purge error during deletion request:", err);
  }

  return { success: true };
}

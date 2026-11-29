import { NextResponse } from "next/server";
import { deletionRequestInputSchema } from "./deletion-request.schema";
import { submitDeletionRequest } from "./deletion-request.service";
import { errorResponse } from "../../lib/errors";

export async function createDeletionRequest(request: Request) {
  try {
    const body = await request.json();
    const parsed = deletionRequestInputSchema.parse(body);
    await submitDeletionRequest(parsed);
    return NextResponse.json(
      {
        message:
          "Your account deletion request has been received and will be processed within 30 days.",
      },
      { status: 200 },
    );
  } catch (error) {
    return errorResponse(error);
  }
}

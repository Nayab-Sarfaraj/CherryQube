"use client";

import { useState } from "react";

export function DeleteAccountForm() {
  const [email, setEmail] = useState("");
  const [reason, setReason] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/account/delete-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, reason: reason || undefined }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error?.message || "Failed to submit request.");
      }

      setStatus("success");
      setMessage(
        data.message ||
          "Your account deletion request has been received and will be processed within 30 days.",
      );
    } catch (err) {
      setStatus("error");
      setMessage(
        err instanceof Error ? err.message : "Something went wrong. Please try again.",
      );
    }
  };

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-2xl border border-pine/30 bg-pine/10 p-6 text-pine"
      >
        <h3 className="font-display text-xl">Request Submitted</h3>
        <p className="mt-2 text-sm leading-relaxed">{message}</p>
        <p className="mt-3 text-xs text-ink/70">
          A confirmation record has been logged. You may close this page.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
      <div>
        <label htmlFor="email" className="block text-sm font-medium">
          Account Email <span className="text-red-700">*</span>
        </label>
        <p className="text-xs text-ink/70">
          Enter the email address associated with your CherryQube account (e.g. your Google sign-in email).
        </p>
        <input
          id="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your.email@example.com"
          className="mt-1 block w-full rounded-xl border border-ink/20 bg-canvas px-4 py-2.5 text-sm focus:border-cranberry focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="reason" className="block text-sm font-medium">
          Reason for deletion <span className="text-xs text-ink/60">(Optional)</span>
        </label>
        <textarea
          id="reason"
          rows={3}
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="Tell us why you are leaving (optional)..."
          className="mt-1 block w-full rounded-xl border border-ink/20 bg-canvas px-4 py-2 text-sm focus:border-cranberry focus:outline-none"
        />
      </div>

      {status === "error" && (
        <p role="alert" className="text-sm text-red-800">
          {message}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full rounded-full bg-cranberry px-6 py-3 font-medium text-white transition hover:opacity-90 disabled:opacity-50"
      >
        {status === "loading" ? "Submitting Request…" : "Submit Deletion Request"}
      </button>
    </form>
  );
}

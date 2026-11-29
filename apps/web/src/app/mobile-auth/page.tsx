"use client";

import { useAuth, useClerk } from "@clerk/nextjs";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useState } from "react";
import { safeMobileReturnPath } from "./return-path";

declare global {
  interface Window {
    ReactNativeWebView?: { postMessage(message: string): void };
  }
}

const ticketAttempts = new Map<string, Promise<string | null>>();

function formatAuthError(err: unknown): string {
  if (typeof err === "object" && err !== null && "errors" in err) {
    const errors = (err as { errors?: unknown }).errors;
    if (Array.isArray(errors) && errors.length > 0) {
      const first = errors[0] as {
        code?: unknown;
        message?: unknown;
        longMessage?: unknown;
      };
      const code = typeof first?.code === "string" ? first.code : "";
      const msg =
        typeof first?.longMessage === "string"
          ? first.longMessage
          : typeof first?.message === "string"
            ? first.message
            : "";
      if (code && msg) return `${code}: ${msg}`;
      if (code || msg) return code || msg;
    }
  }
  if (err instanceof Error && err.message) return err.message;
  return "Unknown error";
}

function nativeMessage(type: "REQUEST_AUTH") {
  window.ReactNativeWebView?.postMessage(JSON.stringify({ type }));
}

function MobileAuthContent() {
  const { isLoaded, isSignedIn } = useAuth();
  const { client, setActive, signOut } = useClerk();
  const params = useSearchParams();
  const [error, setError] = useState("");
  const ticket = params.get("ticket");
  const returnPath = useMemo(
    () => safeMobileReturnPath(params.get("returnTo")),
    [params],
  );
  const target = useMemo(() => {
    const url = new URL(returnPath, "https://cherryqube.invalid");
    url.searchParams.set("embed", "1");
    url.searchParams.set("nativeSession", "1");
    return `${url.pathname}${url.search}${url.hash}`;
  }, [returnPath]);

  useEffect(() => {
    if (!isLoaded) return;
    if (!ticket || !client || !setActive) return;

    let cancelled = false;
    let attempt = ticketAttempts.get(ticket);

    if (!attempt) {
      attempt = (async () => {
        try {
          if (isSignedIn || client.sessions.length > 0) {
            await signOut(() => {});
          }
          const result = await client.signIn.create({
            strategy: "ticket",
            ticket,
          });
          if (!result.createdSessionId) throw new Error("Ticket not accepted");
          await setActive({
            session: result.createdSessionId,
            navigate: async () => {},
          });
          window.location.replace(target);
          return null;
        } catch (err) {
          const detail = formatAuthError(err);
          return `This sign-in link expired. Return to the app and try again. (${detail})`;
        }
      })();
      ticketAttempts.set(ticket, attempt);
    }

    void attempt.then((errMsg) => {
      if (!cancelled && errMsg) {
        setError(errMsg);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [client, isLoaded, isSignedIn, setActive, signOut, target, ticket]);

  const displayError =
    error ||
    (isLoaded && !ticket
      ? "This sign-in link expired. Return to the app and try again."
      : "");

  return (
    <main className="mx-auto flex min-h-dvh max-w-md items-center px-6 text-center">
      <div>
        <h1 className="font-display text-3xl">Signing you in…</h1>
        <p className="mt-3">You can return to the app in a moment.</p>
        {displayError && (
          <div className="mt-4 space-y-3">
            <p role="alert" className="text-red-800">
              {displayError}
            </p>
            <button
              type="button"
              className="rounded-full bg-accent px-5 py-2 font-medium text-white"
              onClick={() => nativeMessage("REQUEST_AUTH")}
            >
              Retry in the app
            </button>
          </div>
        )}
      </div>
    </main>
  );
}

function MobileAuthFallback() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md items-center px-6 text-center">
      <div>
        <h1 className="font-display text-3xl">Signing you in…</h1>
        <p className="mt-3">You can return to the app in a moment.</p>
      </div>
    </main>
  );
}

export default function MobileAuthPage() {
  return (
    <Suspense fallback={<MobileAuthFallback />}>
      <MobileAuthContent />
    </Suspense>
  );
}

export const dynamic = "force-dynamic";

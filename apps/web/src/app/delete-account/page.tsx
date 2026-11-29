import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";
import { siteConfig } from "@/lib/site-config";
import { DeleteAccountForm } from "./delete-form";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Delete Account · CherryQube",
  description:
    "Request deletion of your CherryQube account and all associated personal data.",
  alternates: {
    types: {
      "text/markdown": `${siteConfig.getBaseUrl()}/delete-account.md`,
    },
  },
};

export default function DeleteAccountPage() {
  return (
    <LegalPage title="Delete Account & Data">
      <section>
        <h2>Developer & App Information</h2>
        <p>
          <strong>App:</strong> CherryQube
        </p>
        <p>
          <strong>Developer:</strong> Nayab Sarfaraj
        </p>
        <p>
          This page allows CherryQube users to submit an account and personal data
          deletion request in compliance with Google Play Store policies.
        </p>
      </section>

      <section>
        <h2>How to request account deletion</h2>
        <ol className="list-decimal space-y-2 pl-5">
          <li>
            <strong>Step 1:</strong> Enter the email address associated with your
            CherryQube account (the email you used for Google or email sign-in).
          </li>
          <li>
            <strong>Step 2:</strong> Optionally, share a reason for leaving to help
            us improve.
          </li>
          <li>
            <strong>Step 3:</strong> Click <em>Submit Deletion Request</em>.
          </li>
        </ol>
      </section>

      <section className="rounded-2xl border border-ink/10 bg-ink/5 p-6">
        <h2 className="!mt-0">Submit Deletion Request</h2>
        <DeleteAccountForm />
      </section>

      <section>
        <h2>What data is deleted</h2>
        <p>
          Upon processing your request, the following data will be permanently and
          irreversibly deleted from our servers:
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Your account profile and login authentication credentials (Clerk).</li>
          <li>Your saved greeting card and video invitation drafts and creations.</li>
          <li>Your guest lists, guest tokens, and RSVP links.</li>
          <li>All uploaded photos and generated video renders associated with your account.</li>
          <li>Unused export credits and creator entitlements.</li>
        </ul>
      </section>

      <section>
        <h2>What data is kept and retention periods</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <strong>Account and generated content:</strong> Permanently deleted within
            30 days of request submission (or immediately upon automated processing).
          </li>
          <li>
            <strong>Financial / Transaction records:</strong> If you made digital
            credit purchases, transaction identifiers (receipt IDs and amounts) are
            retained by payment processors (Polar / Google Play Billing) for up to 7
            years as required by applicable tax, financial reporting, and statutory
            anti-fraud regulations. No credit card or bank details are stored on our
            servers.
          </li>
          <li>
            <strong>Deletion audit log:</strong> A cryptographic audit record of your
            deletion request is retained to prove compliance with data protection
            regulations.
          </li>
        </ul>
      </section>

      <section>
        <h2>Alternative in-app deletion</h2>
        <p>
          If you currently have the CherryQube app installed, you can also delete
          your account immediately by navigating to <strong>Account → Delete Account</strong>.
        </p>
      </section>
    </LegalPage>
  );
}

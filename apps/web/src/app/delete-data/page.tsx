import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal/legal-page";
import { siteConfig } from "@/lib/site-config";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Delete Your Data – CherryQube",
  description:
    "How to delete a CherryQube creation and its associated data without deleting your account.",
  alternates: {
    types: {
      "text/markdown": `${siteConfig.getBaseUrl()}/delete-data.md`,
    },
  },
  other: {
    "ai-summary":
      "Instructions for deleting an individual CherryQube greeting card or video invitation and its associated content while keeping the creator account.",
  },
};

export default function DeleteDataPage() {
  const supportEmail = siteConfig.getSupportEmail();

  return (
    <LegalPage title="Delete Your Data – CherryQube">
      <section>
        <p>
          You can delete individual greeting cards and video invitations without
          deleting your CherryQube account. This removes the selected creation
          and its associated content while keeping your account available for
          future creations.
        </p>
      </section>

      <section>
        <h2>How to delete your data</h2>
        <ol className="list-decimal space-y-2 pl-5">
          <li>Open CherryQube and sign in.</li>
          <li>Navigate to the Dashboard.</li>
          <li>
            Locate the greeting card or video invitation you want to delete.
          </li>
          <li>Select Delete and confirm the deletion.</li>
        </ol>
      </section>

      <section>
        <h2>What data is deleted</h2>
        <p>
          Deleting a creation removes the data associated with that creation:
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Saved drafts and creation details.</li>
          <li>Generated greeting cards and video invitations.</li>
          <li>Exported videos and poster images.</li>
          <li>Associated guest information, guest links, and RSVP links.</li>
          <li>
            Uploaded photos that are no longer associated with another creation,
            after the cleanup period below.
          </li>
        </ul>
      </section>

      <section>
        <h2>What data is retained</h2>
        <p>
          Your account is not deleted. Your account information, including your
          name, email address, and CherryQube user ID, remains intact so that
          you can continue to use CherryQube.
        </p>
      </section>

      <section>
        <h2>Data retention period</h2>
        <p>
          Confirmation removes the selected creation, its guest information, and
          its generated render files from CherryQube&apos;s live database and
          media storage as part of the deletion process. An uploaded photo that
          is no longer used by any other creation is removed by the existing
          cleanup process after seven days. CherryQube does not maintain a
          separate application-level backup archive for deleted creation
          content. Infrastructure-provider backup retention, if enabled for
          disaster recovery, follows that provider&apos;s configured lifecycle
          rather than a separate CherryQube deletion schedule.
        </p>
      </section>

      <section>
        <h2>Account deletion</h2>
        <p>
          To permanently delete your full CherryQube account and its associated
          data, visit <Link href="/delete-account">Delete account</Link>.
        </p>
      </section>

      <section>
        <h2>Contact information</h2>
        <p>
          For help deleting a creation or questions about this process, email{" "}
          <a href={`mailto:${supportEmail}`}>{supportEmail}</a>.
        </p>
      </section>
    </LegalPage>
  );
}

import type { Metadata } from "next";
import { SimplePage } from "@/components/sections/shared/SimplePage";
import { buildMetadata, getSeoSettings } from "@/lib/seo";

// TODO(legal): draft written from what the site actually collects. Have it reviewed before launch
// and update LAST_UPDATED whenever the text changes.
const LAST_UPDATED = "December 1, 2026";
const CONTACT_EMAIL = "info@arbreesolutions.com";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoSettings("privacy-policy");
  return buildMetadata(seo, {
    title: "Privacy Policy",
    description: "How Arbree Solutions collects, uses and protects your personal information.",
    path: "/privacy-policy",
  });
}

export default function PrivacyPolicyPage() {
  return (
    <SimplePage
      title={
        <>
          Privacy <span className="text-primary">Policy</span>
        </>
      }
      intro={<p>Last updated: {LAST_UPDATED}</p>}
    >
      <p>
        This policy explains what personal information Arbree Limited (&ldquo;Arbree
        Solutions&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) collects through this website, how
        we use it, and the choices you have.
      </p>

      <h2>Information we collect</h2>
      <ul>
        <li>
          <strong>Contact form:</strong> your name, email address, optional phone number and the
          message you send us.
        </li>
        <li>
          <strong>Partner referral form:</strong> your email address, so we can send you a partner
          tracking link.
        </li>
        <li>
          <strong>Usage data:</strong> if analytics is enabled, tools such as Google Analytics and
          Google Tag Manager collect information like pages visited, device and browser type, and
          approximate location, using cookies or similar technologies.
        </li>
      </ul>

      <h2>How we use your information</h2>
      <ul>
        <li>To reply to your enquiry and discuss a potential project.</li>
        <li>To run our partner referral programme.</li>
        <li>To understand how the website is used and improve it.</li>
      </ul>
      <p>We do not sell your personal information.</p>

      <h2>Sharing</h2>
      <p>
        We share information only with service providers that help us run this website (for
        example hosting, database and analytics providers), and only as needed for them to provide
        that service, or where the law requires it.
      </p>

      <h2>Retention</h2>
      <p>
        We keep enquiries and referral sign-ups for as long as needed to respond and maintain our
        business relationship, then delete them.
      </p>

      <h2>Your choices</h2>
      <p>
        You can ask us to access, correct or delete the personal information we hold about you by
        emailing <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. You can block or delete
        cookies in your browser settings.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        We may update this policy from time to time. The date at the top of this page shows when
        it last changed.
      </p>

      <h2>Contact</h2>
      <p>
        Arbree Limited, House 1320, Road 13, Avenue 02, Mirpur DOHS, Dhaka 1216, Bangladesh.
        Email: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
    </SimplePage>
  );
}

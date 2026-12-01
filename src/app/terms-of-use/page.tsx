import type { Metadata } from "next";
import Link from "next/link";
import { SimplePage } from "@/components/sections/shared/SimplePage";
import { buildMetadata, getSeoSettings } from "@/lib/seo";

// TODO(legal): draft terms for the marketing website only (client work is governed by individual
// contracts). Have it reviewed before launch and update LAST_UPDATED whenever the text changes.
const LAST_UPDATED = "December 1, 2026";
const CONTACT_EMAIL = "info@arbreesolutions.com";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoSettings("terms-of-use");
  return buildMetadata(seo, {
    title: "Terms of Use",
    description: "The terms that apply when you use the Arbree Solutions website.",
    path: "/terms-of-use",
  });
}

export default function TermsOfUsePage() {
  return (
    <SimplePage
      title={
        <>
          Terms of <span className="text-primary">Use</span>
        </>
      }
      intro={<p>Last updated: {LAST_UPDATED}</p>}
    >
      <p>
        These terms apply to your use of the Arbree Solutions website, operated by Arbree Limited.
        By using the website you agree to them. Services we deliver to clients are governed by
        separate written agreements.
      </p>

      <h2>Use of the website</h2>
      <p>
        You may browse the website and contact us for lawful purposes. You agree not to misuse it,
        including by attempting to gain unauthorised access, interfering with its operation, or
        submitting false or harmful information through its forms.
      </p>

      <h2>Content and intellectual property</h2>
      <p>
        Text, graphics, logos and other content on this website belong to Arbree Limited or are
        used with permission. Client names, logos and project materials shown in our portfolio
        remain the property of their respective owners. You may not copy or reuse this content
        without our written permission.
      </p>

      <h2>Accuracy of information</h2>
      <p>
        We work to keep the information on this website accurate and up to date, but it is
        provided for general information only and does not form an offer or contract.
      </p>

      <h2>Third-party links</h2>
      <p>
        The website may link to third-party sites. We are not responsible for their content or
        privacy practices.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the extent permitted by law, Arbree Limited is not liable for any loss arising from
        your use of, or inability to use, this website.
      </p>

      <h2>Privacy</h2>
      <p>
        How we handle personal information is described in our{" "}
        <Link href="/privacy-policy">Privacy Policy</Link>.
      </p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of Bangladesh.</p>

      <h2>Contact</h2>
      <p>
        Questions about these terms? Email{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
    </SimplePage>
  );
}

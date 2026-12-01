import type { Metadata } from "next";
import { SimplePage } from "@/components/sections/shared/SimplePage";
import { buildMetadata, getSeoSettings } from "@/lib/seo";

const CAREERS_EMAIL = "info@arbreesolutions.com";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoSettings("careers");
  return buildMetadata(seo, {
    title: "Careers",
    description:
      "Join Arbree Solutions and build software, products and teams with a young, dynamic crew in Dhaka.",
    path: "/careers",
  });
}

export default function CareersPage() {
  return (
    <SimplePage
      activePath="/careers"
      title={
        <>
          Build Your <span className="text-primary">Career</span> With Us
        </>
      }
      intro={
        <p>
          We&apos;re a young, dynamic team of engineers, designers and problem-solvers. If you love
          building great products, we&apos;d love to hear from you.
        </p>
      }
    >
      <h2>Open positions</h2>
      <p>
        We don&apos;t have any open roles listed right now, but we&apos;re always happy to meet
        talented people.
      </p>
      <h2>Send us your CV</h2>
      <p>
        Email your CV and a short note about what you&apos;d like to work on to{" "}
        <a href={`mailto:${CAREERS_EMAIL}?subject=Career%20enquiry`}>{CAREERS_EMAIL}</a>.
        We&apos;ll get back to you when a matching role opens up.
      </p>
    </SimplePage>
  );
}

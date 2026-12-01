import type { Metadata } from "next";
import Link from "next/link";
import { SimplePage } from "@/components/sections/shared/SimplePage";

export const metadata: Metadata = {
  title: "Page not found | Arbree Solutions",
  description: "The page you are looking for does not exist.",
};

export default function NotFound() {
  return (
    <SimplePage
        title={
          <>
            Page <span className="text-primary">not found</span>
          </>
        }
        intro={
          <div className="flex flex-col items-center gap-8">
            <p>The page you&apos;re looking for doesn&apos;t exist or may have moved.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/"
                className="flex h-12 items-center justify-center rounded-[60px] bg-primary px-8 text-base font-medium text-white transition-opacity hover:opacity-90"
              >
                Back to home
              </Link>
              <Link
                href="/contact"
                className="flex h-12 items-center justify-center rounded-[60px] border border-primary px-8 text-base font-medium text-primary transition-colors hover:bg-primary-soft"
              >
                Contact us
              </Link>
            </div>
          </div>
        }
      />
  );
}

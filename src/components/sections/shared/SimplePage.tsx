import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

/** Shared shell for plain content pages (careers, legal, 404): header, centered title block, body, footer. */
export function SimplePage({
  title,
  intro,
  activePath,
  children,
}: {
  title: React.ReactNode;
  intro?: React.ReactNode;
  activePath?: string;
  children?: React.ReactNode;
}) {
  return (
    <>
      <Header activePath={activePath} />
      <main className="flex-1">
        <section className="bg-white px-[30px] pb-10 pt-[110px] sm:pt-[140px] lg:px-[60px] lg:pb-6 lg:pt-[180px]">
          <div className="mx-auto flex max-w-[900px] flex-col items-center gap-6 text-center">
            <h1 className="text-[26px] font-bold leading-[1.3] text-ink sm:text-[48px] lg:text-[64px]">
              {title}
            </h1>
            {intro && (
              <div className="max-w-[720px] text-sm leading-7 text-body sm:text-base sm:leading-8">
                {intro}
              </div>
            )}
          </div>
        </section>
        {children && (
          <section className="bg-white px-[30px] pb-16 pt-6 sm:pb-24 lg:px-[60px]">
            <div className="rich-content mx-auto max-w-[900px]">{children}</div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}

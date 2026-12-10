import type { Metadata } from "next";
import { PageHero } from "@/app/components/page-hero";
import { SectionHeading } from "@/app/components/section-heading";
import { createPageMetadata } from "@/lib/seo";

const pageDescription =
  "An example about page for the starter. Replace the placeholder copy with your own academic and professional background.";

export const metadata: Metadata = createPageMetadata({
  title: "About",
  description: pageDescription,
  path: "/about",
});

export default function AboutPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <PageHero title="About" description={pageDescription} />

      <div className="container-page py-12 space-y-12 lg:py-16 lg:space-y-16">
        <section aria-labelledby="about-me-heading">
          <SectionHeading id="about-me-heading">About This Demo</SectionHeading>
          <p className="max-w-2xl text-muted leading-relaxed md:text-lg">
            This page contains neutral placeholder copy so the layout can be
            reviewed without publishing a real biography. Replace these
            paragraphs with your own introduction, education, experience, and
            research interests. Keep every public claim specific and
            verifiable.
          </p>
        </section>

        <section aria-labelledby="interests-heading">
          <SectionHeading id="interests-heading">
            Research &amp; Technical Interests
          </SectionHeading>
          <p className="max-w-2xl text-muted leading-relaxed md:text-lg">
            Use this section to describe the topics you work on and the questions
            you want to explore. A short, focused statement is usually more
            useful than a list of every technology you have touched.
          </p>
        </section>

        <section aria-labelledby="learning-heading">
          <SectionHeading id="learning-heading">
            Learning, Collaboration &amp; Beyond
          </SectionHeading>
          <p className="max-w-2xl text-muted leading-relaxed md:text-lg">
            Use this section for teaching, mentoring, community work, or other
            collaboration. Describe what you contributed and what you learned
            rather than relying on broad claims about leadership.
          </p>
        </section>

        <section aria-labelledby="looking-ahead-heading">
          <SectionHeading id="looking-ahead-heading">Looking Ahead</SectionHeading>
          <p className="max-w-2xl text-muted leading-relaxed md:text-lg">
            Use this section for the directions you want to explore next. Keep it
            forward-looking and grounded in work you can describe honestly.
          </p>
        </section>
      </div>
    </main>
  );
}

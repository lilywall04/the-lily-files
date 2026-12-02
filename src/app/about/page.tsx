import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import SectionHeading from "@/components/ui/SectionHeading";
import Timeline from "@/components/about/Timeline";
import Currently from "@/components/home/Currently";

import {
  getTimeline,
  getCurrentStatus,
  getSiteSettings,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "About | The Lily Files",
};

export default async function AboutPage() {
  const [timeline, currentStatus, settings] = await Promise.all([
    getTimeline(),
    getCurrentStatus(),
    getSiteSettings(),
  ]);

  const quickFacts = [
    {
      label: "Based in",
      value: settings.location || "Location placeholder",
    },
    {
      label: "Education",
      value: settings.education || "Education placeholder",
    },
    {
      label: "Occupation",
      value: settings.occupation || "Occupation placeholder",
    },
    {
      label: "Interests",
      value: settings.interests || "Interests placeholder",
    },
    {
      label: "Favorite thing",
      value: settings.favorite_thing || "Favorite thing placeholder",
    },
    {
      label: "Current goal",
      value: settings.current_goal || "Goal placeholder",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <PageHeader
        title="The Girl Behind the Files"
        eyebrow="A little about me"
        description="Personal introduction placeholder."
      />

      {/* Introduction */}
      <section className="grid items-center gap-10 md:grid-cols-2">
        <ImagePlaceholder
          src={settings.editor_photo || null}
          alt="Portrait placeholder"
          aspectRatio="portrait"
        />

        <div>
          <p className="font-handwritten text-4xl text-burgundy">
            Hi, I&apos;m Lily.
          </p>

          <h2 className="mt-4 font-serif text-4xl md:text-5xl">
            A little introduction.
          </h2>

          <p className="mt-6 leading-loose text-muted">
            {settings.about_intro || "Introduction placeholder."}
          </p>

          <p className="mt-5 leading-loose text-muted">
            {settings.biography || "Biography placeholder."}
          </p>

          <p className="mt-8 font-handwritten text-4xl text-burgundy">
            xoxo, Lily.
          </p>
        </div>
      </section>

      {/* Quick facts */}
      <section className="my-16 border-y border-gold/40 py-10">
        <SectionHeading title="The quick files" />

        <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {quickFacts.map((fact) => (
            <div key={fact.label}>
              <dt className="text-xs uppercase tracking-widest text-burgundy">
                {fact.label}
              </dt>

              <dd className="mt-2 font-serif text-xl">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Timeline and current status */}
      <div className="grid gap-12 lg:grid-cols-[2fr_1fr]">
        <section>
          <SectionHeading
            title="The story so far"
            subtitle="A timeline of little and big moments"
          />

          <Timeline items={timeline} />
        </section>

        <aside>
          <Currently items={currentStatus} />
        </aside>
      </div>
    </div>
  );
}

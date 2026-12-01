import PageHeader from "@/components/ui/PageHeader";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <PageHeader
        title="About"
        description="A little introduction to the person behind the files."
      />
      <div className="space-y-5 leading-relaxed text-muted">
        <p>
          Welcome to my little corner of the internet. This is where I collect
          life updates, late-night thoughts, things I’m building, and everything
          in between.
        </p>
        <p>Thanks for being here. XOXO, Lily.</p>
      </div>
    </div>
  );
}

import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight text-ink">About</h1>
      <p className="mt-4 text-base leading-relaxed text-muted">
        Bizness Shelter helps teams ship branded merchandise that people
        actually want to use — apparel, drinkware, tech gear, and welcome kits
        with your logo placed exactly where it belongs.
      </p>
      <p className="mt-4 text-base leading-relaxed text-muted">
        Browse the catalogue, customize placements, and checkout when you are
        ready. Need volume pricing or a custom kit? Request a quote and we will
        follow up.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/catalogue"
          className="btn-press inline-flex rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-white"
        >
          Shop catalogue
        </Link>
        <Link
          href="/quote"
          className="btn-press inline-flex rounded-xl bg-surface px-6 py-3 text-sm font-semibold text-ink"
        >
          Get a quote
        </Link>
      </div>
    </main>
  );
}

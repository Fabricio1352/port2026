import Link from "next/link";
import { Camera } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type GalleryItem = {
  title: string;
  note: string;
  imageSrc?: string;
  imageAlt?: string;
};

type ProjectCasePageProps = {
  eyebrow: string;
  title: string;
  summary: string;
  status: string;
  stack: string[];
  problem: string;
  approach: string[];
  outcomes: string[];
  gallery: GalleryItem[];
  mediaIntro?: string;
  icon: LucideIcon;
};

export function ProjectCasePage({
  eyebrow,
  title,
  summary,
  status,
  stack,
  problem,
  approach,
  outcomes,
  gallery,
  mediaIntro,
  icon: Icon,
}: ProjectCasePageProps) {
  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <section className="relative overflow-hidden border-b border-neutral-200 bg-[#f7f4ef] px-5 py-16 sm:px-8">
        <div className="absolute inset-0 hero-grid" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl">
          <div className="mb-8 flex flex-wrap gap-3">
            <Link
              className="inline-flex h-11 items-center gap-2 rounded-md border border-neutral-300 bg-white/80 px-4 text-sm font-semibold text-neutral-900 transition hover:border-neutral-500"
              href="/"
            >
              Back to IT profile
            </Link>
          </div>

          <div className="grid gap-10 lg:grid-cols-[1fr_0.55fr] lg:items-end">
            <div>
              <p className="mb-5 inline-flex w-fit items-center gap-2 rounded-md border border-[#d6c7a7] bg-white/80 px-3 py-2 text-sm font-semibold text-[#725514] shadow-sm">
                <Icon className="size-4" />
                {eyebrow}
              </p>
              <h1 className="max-w-5xl text-4xl font-semibold leading-[1.05] text-neutral-950 sm:text-6xl">
                {title}
              </h1>
              <p className="mt-6 max-w-3xl text-base leading-8 text-neutral-700 sm:text-lg">
                {summary}
              </p>
            </div>

            <aside className="border border-neutral-900 bg-neutral-950 p-5 text-neutral-50 shadow-2xl">
              <p className="font-mono text-sm font-semibold uppercase tracking-[0.18em] text-[#68d391]">
                Case study
              </p>
              <div className="mt-5 border-t border-neutral-800 pt-5">
                <p className="text-sm text-neutral-400">Status</p>
                <p className="mt-1 font-semibold text-white">{status}</p>
              </div>
              <div className="mt-5 border-t border-neutral-800 pt-5">
                <p className="text-sm text-neutral-400">Stack / scope</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {stack.map((item) => (
                    <span key={item} className="rounded-md border border-neutral-700 bg-neutral-900 px-3 py-2 text-sm text-neutral-200">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="border-b border-neutral-200 bg-white px-5 py-16 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="section-label">Problem</p>
            <h2 className="mt-3 text-3xl font-semibold text-neutral-950 sm:text-4xl">
              What needed to be solved.
            </h2>
          </div>
          <p className="text-base leading-8 text-neutral-700 sm:text-lg">{problem}</p>
        </div>
      </section>

      <section className="border-b border-neutral-200 bg-[#f3f7f6] px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="section-label">Engineering approach</p>
          <h2 className="mt-3 max-w-3xl text-3xl font-semibold text-neutral-950 sm:text-4xl">
            Design decisions and execution path.
          </h2>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {approach.map((item) => (
              <article key={item} className="border border-neutral-200 bg-white p-5">
                <p className="text-base leading-7 text-neutral-700">{item}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-neutral-200 bg-[#111827] px-5 py-16 text-white sm:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="section-label section-label-dark">Value</p>
          <h2 className="mt-3 max-w-3xl text-3xl font-semibold sm:text-4xl">
            Operational value and proof points.
          </h2>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {outcomes.map((item) => (
              <article key={item} className="border border-neutral-700 bg-[#172033] p-6">
                <p className="text-base leading-7 text-neutral-300">{item}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {gallery.length > 0 && (
        <section className="bg-white px-5 py-16 sm:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="section-label">Photos and evidence</p>
                <h2 className="mt-3 max-w-2xl text-3xl font-semibold text-neutral-950 sm:text-4xl">
                  Project media and evidence.
                </h2>
              </div>
              <p className="max-w-xl text-base leading-7 text-neutral-600">
                {mediaIntro ?? "Project photos, diagrams and evidence that show how the work was planned, executed and validated."}
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {gallery.map((item) => (
                <article key={item.title} className="overflow-hidden border border-neutral-200 bg-[#fbfaf7]">
                  {item.imageSrc ? (
                    <div className="relative aspect-[4/3] border-b border-neutral-200 bg-neutral-950">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.imageSrc}
                        alt={item.imageAlt ?? item.title}
                        loading="eager"
                        className="h-full w-full object-contain"
                      />
                    </div>
                  ) : (
                    <div className="grid aspect-[4/3] place-items-center border-b border-dashed border-neutral-300 bg-white">
                      <Camera className="size-8 text-[#0f766e]" />
                    </div>
                  )}
                  <div className="p-5">
                    <h3 className="text-xl font-semibold text-neutral-950">{item.title}</h3>
                    <p className="mt-4 text-base leading-7 text-neutral-600">{item.note}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

import {
  ArrowUpRight,
  BadgeCheck,
  Mail,
  Terminal,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Tile = {
  title: string;
  icon: LucideIcon;
  items: string[];
};

type TextBlock = {
  title: string;
  eyebrow: string;
  text: string;
  icon: LucideIcon;
};

type ProjectBlock = {
  title: string;
  text: string;
  icon: LucideIcon;
  href?: string;
};

type CertificationBlock = {
  title: string;
  status: string;
  text: string;
  icon: LucideIcon;
};

type FocusedProfilePageProps = {
  badge: string;
  title: string;
  subtitle: string;
  profileName: string;
  metrics: [string, string][];
  terminalLines: [string, string][];
  focusEyebrow: string;
  focusTitle: string;
  focusText: string;
  tiles: Tile[];
  proof: TextBlock[];
  certifications?: CertificationBlock[];
  projects: ProjectBlock[];
  ctaTitle: string;
  ctaText: string;
};

export function FocusedProfilePage({
  badge,
  title,
  subtitle,
  profileName,
  metrics,
  terminalLines,
  focusEyebrow,
  focusTitle,
  focusText,
  tiles,
  proof,
  certifications,
  projects,
  ctaTitle,
  ctaText,
}: FocusedProfilePageProps) {
  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <section className="relative overflow-hidden border-b border-neutral-200 bg-[#f7f4ef]">
        <div className="absolute inset-0 hero-grid" aria-hidden="true" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#f7f4ef] to-transparent" />

        <div className="relative mx-auto grid max-w-7xl gap-10 px-5 pb-10 pt-8 sm:px-8 md:pb-16 md:pt-14 lg:grid-cols-[1fr_0.9fr] lg:pb-20 lg:pt-20">
          <div className="flex flex-col justify-start md:min-h-[500px] lg:pt-6">
            <p className="mb-5 inline-flex w-fit items-center gap-2 rounded-md border border-[#d6c7a7] bg-white/80 px-3 py-2 text-sm font-semibold text-[#725514] shadow-sm">
              <BadgeCheck className="size-4" />
              {badge}
            </p>

            <h1 className="max-w-4xl text-4xl font-semibold leading-[1.05] text-neutral-950 sm:text-6xl lg:text-7xl">
              {title}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-neutral-700 sm:text-lg">
              {subtitle}
            </p>

          </div>

          <div className="hidden items-center md:flex lg:justify-end">
            <div className="w-full max-w-xl border border-neutral-900 bg-neutral-950 p-4 text-neutral-50 shadow-2xl">
              <div className="mb-4 flex items-center justify-between border-b border-neutral-800 pb-3">
                <div className="flex items-center gap-2">
                  <Terminal className="size-4 text-[#68d391]" />
                  <span className="font-mono text-sm text-neutral-300">{profileName}</span>
                </div>
                <span className="rounded-sm bg-[#68d391] px-2 py-1 font-mono text-xs font-bold text-neutral-950">
                  ACTIVE
                </span>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {metrics.map(([value, label]) => (
                  <div key={label} className="border border-neutral-800 bg-neutral-900 p-4">
                    <div className="font-mono text-2xl font-semibold text-white">{value}</div>
                    <div className="mt-1 text-sm text-neutral-400">{label}</div>
                  </div>
                ))}
              </div>

              <div className="mt-4 grid gap-3">
                {terminalLines.map(([key, value]) => (
                  <div
                    key={key}
                    className="grid grid-cols-[112px_1fr] items-center border border-neutral-800 bg-neutral-900 px-4 py-3 font-mono text-sm"
                  >
                    <span className="text-[#68d391]">{key}</span>
                    <span className="text-neutral-300">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="focus" className="border-b border-neutral-200 bg-white px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="section-label">{focusEyebrow}</p>
              <h2 className="mt-3 max-w-2xl text-3xl font-semibold text-neutral-950 sm:text-4xl">
                {focusTitle}
              </h2>
            </div>
            <p className="max-w-xl text-base leading-7 text-neutral-600">{focusText}</p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {tiles.map((tile) => {
              const Icon = tile.icon;

              return (
                <article key={tile.title} className="border border-neutral-200 bg-[#fbfaf7] p-5">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-md bg-[#dff3ed] text-[#0f766e]">
                      <Icon className="size-5" />
                    </span>
                    <h3 className="text-lg font-semibold text-neutral-950">{tile.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {tile.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-neutral-200 bg-white px-3 py-2 text-sm font-medium text-neutral-700"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-b border-neutral-200 bg-[#f3f7f6] px-5 py-16 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-4">
          {proof.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.title} className="flex gap-4">
                <Icon className="mt-1 size-6 shrink-0 text-[#9f1239]" />
                <div>
                  <p className="section-label">{item.eyebrow}</p>
                  <h3 className="mt-2 font-semibold text-neutral-950">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-neutral-600">{item.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {certifications && certifications.length > 0 && (
        <section className="border-b border-neutral-200 bg-white px-5 py-16 sm:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="section-label">Certifications and education</p>
                <h2 className="mt-3 max-w-2xl text-3xl font-semibold text-neutral-950 sm:text-4xl">
                  Formal learning backed by practical systems work.
                </h2>
              </div>
              <p className="max-w-xl text-base leading-7 text-neutral-600">
                Cloud, networking and software engineering foundations connected to real IT engineering,
                infrastructure and operational problem solving.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {certifications.map((item) => {
                const Icon = item.icon;

                return (
                  <article key={item.title} className="border border-neutral-200 bg-[#fbfaf7] p-6">
                    <div className="mb-5 flex items-center justify-between gap-4">
                      <span className="grid size-11 place-items-center rounded-md bg-[#dff3ed] text-[#0f766e]">
                        <Icon className="size-5" />
                      </span>
                      <span className="rounded-md bg-white px-3 py-1 text-sm font-semibold text-neutral-700 ring-1 ring-neutral-200">
                        {item.status}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-neutral-950">{item.title}</h3>
                    <p className="mt-4 text-base leading-7 text-neutral-600">{item.text}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <section className="border-b border-neutral-200 bg-[#111827] px-5 py-16 text-white sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="section-label section-label-dark">Recent project work</p>
              <h2 className="mt-3 max-w-2xl text-3xl font-semibold sm:text-4xl">
                Some of the latest systems I have worked on.
              </h2>
            </div>
            <p className="max-w-xl text-base leading-7 text-neutral-300">
              A selected set of recent infrastructure, automation and operations projects,
              with more work available beyond what is shown here.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {projects.map((project) => {
              const Icon = project.icon;
              const content = (
                <>
                  <Icon className="size-7 text-[#68d391]" />
                  <h3 className="mt-5 text-xl font-semibold">{project.title}</h3>
                  <p className="mt-4 text-base leading-7 text-neutral-300">{project.text}</p>
                  {project.href && (
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#68d391]">
                      Open case study
                      <ArrowUpRight className="size-4" />
                    </span>
                  )}
                </>
              );

              if (project.href) {
                return (
                  <a
                    key={project.title}
                    className="block border border-neutral-700 bg-[#172033] p-6 transition hover:-translate-y-1 hover:border-[#68d391] hover:bg-[#1f2c46]"
                    href={project.href}
                  >
                    {content}
                  </a>
                );
              }

              return (
                <article key={project.title} className="border border-neutral-700 bg-[#172033] p-6">
                  {content}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#f7f4ef] px-5 py-16 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-center">
          <div>
            <p className="section-label">Contact</p>
            <h2 className="mt-3 max-w-3xl text-3xl font-semibold text-neutral-950 sm:text-4xl">
              {ctaTitle}
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-neutral-700">{ctaText}</p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {[
              [Mail, "Email", "mailto:aldacoaguilerafabricio@gmail.com"],
            ].map(([Icon, label, href]) => {
              const LinkIcon = Icon as LucideIcon;

              return (
                <a
                  key={label as string}
                  className="flex h-12 items-center justify-between rounded-md border border-neutral-300 bg-white px-4 text-sm font-semibold text-neutral-900 transition hover:border-neutral-500"
                  href={href as string}
                >
                  <span className="flex items-center gap-3">
                    <LinkIcon className="size-4 text-[#0f766e]" />
                    {label as string}
                  </span>
                  <ArrowUpRight className="size-4" />
                </a>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}

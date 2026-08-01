import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  BadgeCheck,
  Bot,
  BrainCircuit,
  Cpu,
  FileSearch,
  GitBranch,
  Network,
  ShieldCheck,
  Terminal,
  Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export const metadata: Metadata = {
  title: "Projects | Fabricio Aldaco Aguilera",
  description:
    "Project portfolio for Fabricio Aldaco Aguilera, prepared for software, infrastructure, security, AI and technical operations case studies.",
};

const projectTracks = [
  {
    title: "Engineering projects",
    status: "Portfolio lane",
    icon: BrainCircuit,
    summary: "Software, AI and infrastructure work documented as real case studies.",
    details:
      "This lane will receive projects as they are created or refined: architecture notes, implementation details, repository links, screenshots and business context.",
    tags: ["Software", "AI", "Infrastructure", "Case studies"],
  },
  {
    title: "Security and infrastructure work",
    status: "Portfolio lane",
    icon: ShieldCheck,
    summary: "Security-aware engineering, infrastructure readiness and operational reliability.",
    details:
      "This lane will document work involving access control, hardening, deployment environments, network behavior, troubleshooting and risk-aware technical decisions.",
    tags: ["Security", "Infrastructure", "Troubleshooting", "Reliability"],
  },
  {
    title: "Projects built from scratch",
    status: "Build pipeline",
    icon: Cpu,
    summary: "New repositories and labs that can be designed, built and published over time.",
    details:
      "This lane is for projects created specifically for the portfolio: internal tools, dashboards, AI-enabled systems, integrations, labs or technical documentation systems.",
    tags: ["New repos", "Labs", "Dashboards", "Internal tools"],
  },
  {
    title: "Systems diagnostics toolkit",
    status: "Planned",
    icon: Terminal,
    summary: "Scripts and checklists for operational troubleshooting.",
    details:
      "A future project for service checks, log review, network state, endpoint validation and quick technical reports.",
    tags: ["SysAdmin", "Troubleshooting", "Logs", "Support"],
  },
  {
    title: "Knowledge assistant with RAG",
    status: "Planned",
    icon: Bot,
    summary: "Document search and grounded AI answers over technical knowledge.",
    details:
      "A future project lane for structured knowledge bases, vector search concepts, source-grounded answers and technical documentation workflows.",
    tags: ["RAG", "Knowledge base", "Search", "Docs"],
  },
  {
    title: "Network implementation notes",
    status: "Planned",
    icon: Network,
    summary: "Diagrams, firewall logic and secure connectivity documentation.",
    details:
      "A future project lane for network diagrams, configuration notes, segmentation ideas, firewall rules and secure access planning.",
    tags: ["Networking", "Cisco", "Firewall", "Diagrams"],
  },
];

const projectPrinciples: [LucideIcon, string, string][] = [
  [Workflow, "Outcome first", "Each project should explain the problem, the build and the result."],
  [FileSearch, "Evidence-based", "Prefer real screenshots, repos, logs, demos or concise technical notes."],
  [GitBranch, "Versioned work", "Projects should connect to GitHub, documentation or a live demo when possible."],
];

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <section className="relative overflow-hidden border-b border-neutral-200 bg-[#f7f4ef]">
        <div className="absolute inset-0 hero-grid" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-5 py-6 sm:px-8">
          <nav className="flex items-center justify-between">
            <Link className="flex items-center gap-3" href="/" aria-label="Back to Fabricio profile">
              <span className="grid size-9 place-items-center rounded-md bg-[#111827] text-sm font-semibold text-white">
                FA
              </span>
              <span className="text-sm font-semibold uppercase text-neutral-800">
                Fabricio Aldaco Aguilera
              </span>
            </Link>
            <Link
              className="inline-flex items-center gap-2 rounded-md border border-neutral-300 bg-white/80 px-3 py-2 text-sm font-semibold text-neutral-700 shadow-sm transition hover:border-neutral-500"
              href="/"
            >
              <ArrowLeft className="size-4" />
              Main profile
            </Link>
          </nav>

          <div className="grid gap-10 py-16 lg:grid-cols-[1fr_0.75fr] lg:items-end lg:py-24">
            <div>
              <p className="mb-5 inline-flex w-fit items-center gap-2 rounded-md border border-[#d6c7a7] bg-white/80 px-3 py-2 text-sm font-semibold text-[#725514] shadow-sm">
                <BadgeCheck className="size-4" />
                Projects | Case studies | Technical proof
              </p>
              <h1 className="max-w-4xl text-4xl font-semibold leading-[1.05] text-neutral-950 sm:text-6xl lg:text-7xl">
                Technical projects organized by AI, security, systems and software direction.
              </h1>
            </div>
            <p className="max-w-xl text-base leading-8 text-neutral-700 sm:text-lg">
              This page is the dedicated place for real case studies. The current content is a structured placeholder so each lane can later receive final copy, screenshots, links and measurable outcomes.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-neutral-200 bg-white px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="section-label">Project lanes</p>
              <h2 className="mt-3 max-w-2xl text-3xl font-semibold text-neutral-950 sm:text-4xl">
                Ready for real project details.
              </h2>
            </div>
            <p className="max-w-xl text-base leading-7 text-neutral-600">
              Placeholder structure today, stronger proof later: repository links, demo URLs, screenshots, problem statements and results.
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            {projectTracks.map((project) => {
              const Icon = project.icon;

              return (
                <article key={project.title} className="border border-neutral-200 bg-[#fbfaf7] p-6 transition hover:-translate-y-1 hover:border-[#0f766e] hover:shadow-xl">
                  <div className="mb-5 flex items-center justify-between gap-4">
                    <span className="grid size-11 place-items-center rounded-md bg-[#dff3ed] text-[#0f766e]">
                      <Icon className="size-6" />
                    </span>
                    <span className="rounded-md bg-white px-3 py-1 text-sm font-semibold text-neutral-700 ring-1 ring-neutral-200">
                      {project.status}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-neutral-950">{project.title}</h3>
                  <p className="mt-4 text-base leading-7 text-neutral-600">{project.summary}</p>
                  <p className="mt-4 text-sm leading-6 text-neutral-500">{project.details}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="rounded-md border border-neutral-200 bg-white px-3 py-2 text-sm font-medium text-neutral-700">
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#111827] px-5 py-16 text-white sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-3">
          {projectPrinciples.map(([Icon, title, text]) => {
            const PrincipleIcon = Icon;

            return (
              <div key={title} className="border border-neutral-700 bg-[#172033] p-6">
                <PrincipleIcon className="size-7 text-[#68d391]" />
                <h3 className="mt-5 text-xl font-semibold">{title}</h3>
                <p className="mt-4 text-base leading-7 text-neutral-300">{text}</p>
              </div>
            );
          })}
        </div>

        <div className="mx-auto mt-10 max-w-7xl">
          <Link
            className="inline-flex h-11 items-center gap-2 rounded-md bg-[#68d391] px-4 text-sm font-semibold text-neutral-950 transition hover:bg-[#8ff0b8]"
            href="/"
          >
            Back to main profile
            <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}

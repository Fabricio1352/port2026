import Link from "next/link";
import {
  ArrowUpRight,
  BadgeCheck,
  BrainCircuit,
  BriefcaseBusiness,
  Code2,
  Cpu,
  Database,
  GraduationCap,
  Mail,
  Network,
  Server,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type IconItem = [LucideIcon, string, string];

const SHOW_PROJECTS_SECTION = false;

const focusAreas = [
  {
    title: "AI-enabled engineering",
    icon: BrainCircuit,
    items: ["Agentic workflows", "Knowledge systems", "Decision support", "Operational platforms"],
    expanded:
      "AI applied as engineering leverage: agentic workflows, structured knowledge, tool-connected systems and decision-support experiences that help teams move faster without losing control or context.",
  },
  {
    title: "Enterprise software architecture",
    icon: Code2,
    items: ["Modern web apps", "APIs", "Data flows", "Business logic"],
    expanded:
      "Software creation for business environments: architecture, interfaces, backend/API thinking, data flow design and maintainable solutions that support internal operations and decision making.",
  },
  {
    title: "Infrastructure and cloud readiness",
    icon: Server,
    items: ["Server environments", "Integrations", "Connectivity", "Scalable foundations"],
    expanded:
      "Infrastructure-oriented capability around preparing environments, connecting services, understanding deployment constraints, supporting server setups and designing technical foundations that can grow with the organization.",
  },
  {
    title: "Operations and troubleshooting",
    icon: Network,
    items: ["Network issues", "OS diagnostics", "MDM", "Production support"],
    expanded:
      "Troubleshooting across network behavior, operating systems, endpoint management and support workflows. Strong focus on isolating root causes, documenting findings and restoring functionality with business impact in mind.",
  },
  {
    title: "Security-aware engineering",
    icon: ShieldCheck,
    items: ["OWASP", "Access control", "Hardening", "Risk documentation"],
    expanded:
      "Security as part of delivery: OWASP awareness, access boundaries, hardening mindset, authentication risk, documentation and implementation choices that reduce exposure without blocking execution.",
  },
  {
    title: "Technical project execution",
    icon: BriefcaseBusiness,
    items: ["Ownership", "Prioritization", "Stakeholders", "Documentation"],
    expanded:
      "Execution skills that matter in technical teams: project ownership, blocker tracking, clear communication, prioritization under pressure, stakeholder updates and documentation that keeps work transferable.",
  },
];

const experience = [
  {
    title: "Engineering practice",
    role: "Infrastructure operations, endpoint engineering and process automation",
    label: "Current",
    detail:
      "Hands-on work with MDM, endpoint lifecycle, infrastructure workflows, inventory control, compliance checks and automation in real operational environments.",
    expanded:
      "Current direction: solving operational technology problems with engineering discipline. Work includes endpoint provisioning, device compliance, MDM processes, infrastructure coordination, asset visibility, documentation, stakeholder alignment and technical follow-through when priorities change.",
  },
  {
    title: "Production support and troubleshooting",
    role: "Application, infrastructure, network and database diagnostics",
    label: "Support",
    detail:
      "Root-cause analysis across applications, services, operating systems, network behavior, SQL data validation and production incident workflows.",
    expanded:
      "Problem-solving lane for moving from symptoms to root cause: reading logs, validating data with SQL, checking services and OS behavior, isolating network or environment factors, documenting findings, escalating with useful context and communicating status clearly under SLA pressure.",
  },
  {
    title: "Software and security foundation",
    role: "Architecture, secure software, IoT and technical learning",
    label: "Engineering",
    detail:
      "Engineering foundation with web architecture, OWASP-based security research, microcontrollers, APIs, SQL and analytical problem solving.",
    expanded:
      "Technical base: architecture, secure web concepts, programming, IoT labs, APIs, database thinking and structured analysis. The value is not one single tool; it is the ability to learn fast, document clearly and turn technical ambiguity into a path forward.",
  },
];

const projectSlots = [
  {
    title: "Engineering projects",
    icon: BrainCircuit,
    description: "Software, AI and infrastructure work will be added here as real case studies are built or documented.",
  },
  {
    title: "Technical case studies",
    icon: ShieldCheck,
    description: "Each project will focus on the problem, architecture, implementation decisions and measurable value.",
  },
  {
    title: "Build pipeline",
    icon: Cpu,
    description: "New repositories and lab work can be created from scratch, refined, and published into this portfolio over time.",
  },
];

const profileCards = [
  {
    eyebrow: "AI / Engineering",
    title: "Intelligent engineering workflows",
    text: "Agentic systems, decision support, knowledge infrastructure and AI-enabled operational platforms.",
  },
  {
    eyebrow: "Software",
    title: "Enterprise software",
    text: "Modern architectures, APIs, data flows and business-oriented platforms for internal operations.",
  },
  {
    eyebrow: "Cloud / Infrastructure",
    title: "Technology infrastructure",
    text: "Cloud-ready solutions, server environments, integrations, connectivity and scalable technical foundations.",
  },
  {
    eyebrow: "Operations",
    title: "Technical operations",
    text: "Network and OS-level troubleshooting, MDM, endpoint management, server setup and production support.",
  },
  {
    eyebrow: "Security",
    title: "Security-minded delivery",
    text: "OWASP awareness, access control, hardening, documentation and risk-aware implementation decisions.",
  },
  {
    eyebrow: "Delivery",
    title: "Project execution",
    text: "Prioritization, stakeholder updates, technical documentation, blocker tracking and ownership through delivery.",
  },
];

const highlights: IconItem[] = [
  [BrainCircuit, "AI-enabled solutions", "Designing agentic workflows, knowledge systems and decision-support tools for operational impact."],
  [Server, "Infrastructure readiness", "Server environments, endpoint operations, MDM, integrations and reliable technical foundations."],
  [Database, "Root-cause diagnostics", "Troubleshooting across applications, operating systems, networks, logs and SQL-backed data validation."],
  [GraduationCap, "Execution and leadership", "Project ownership, prioritization, stakeholder alignment and documentation that keeps delivery moving."],
];

const contactLinks: IconItem[] = [
  [Mail, "Email", "mailto:aldacoaguilerafabricio@gmail.com"],
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <section className="relative overflow-hidden border-b border-neutral-200 bg-[#f7f4ef]">
        <div className="absolute inset-0 hero-grid" aria-hidden="true" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#f7f4ef] to-transparent" />

        <nav className="relative mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
          <a className="flex items-center gap-3" href="#top" aria-label="Fabricio Aldaco Aguilera">
            <span className="grid size-9 place-items-center rounded-md bg-[#111827] text-sm font-semibold text-white">
              FA
            </span>
            <span className="text-sm font-semibold uppercase text-neutral-800">
              Fabricio Aldaco Aguilera
            </span>
          </a>
          <div className="hidden items-center gap-2 md:flex">
            {[
              ["Experience", "#experience"],
            ].map(([item, href]) => (
              <Link
                key={item}
                className="rounded-md px-3 py-2 text-sm font-medium text-neutral-700 transition hover:bg-white hover:text-neutral-950"
                href={href}
              >
                {item}
              </Link>
            ))}
          </div>
        </nav>

        <div
          id="top"
          className="relative mx-auto grid max-w-7xl gap-10 px-5 pb-10 pt-8 sm:px-8 md:pb-16 md:pt-14 lg:grid-cols-[1fr_0.9fr] lg:pb-20 lg:pt-20"
        >
          <div className="flex flex-col justify-start md:min-h-[500px] lg:pt-1">
            <p className="mb-5 inline-flex w-fit items-center gap-2 rounded-md border border-[#d6c7a7] bg-white/80 px-3 py-2 text-sm font-semibold text-[#725514] shadow-sm">
              <BadgeCheck className="size-4" />
              Engineering mindset | Practical execution
            </p>

            <h1 className="max-w-4xl text-4xl font-semibold leading-[1.05] text-neutral-950 sm:text-6xl lg:text-7xl">
              Engineering practical solutions for real technical problems.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-neutral-700 sm:text-lg">
              I focus on understanding the problem, connecting the right tools and delivering
              complete solutions that are useful in real operations: clear, documented and built
              to move work forward.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                className="inline-flex h-11 items-center gap-2 rounded-md bg-[#111827] px-4 text-sm font-semibold text-white transition hover:bg-[#253044]"
                href="mailto:aldacoaguilerafabricio@gmail.com"
              >
                <Mail className="size-4" />
                Contact
              </a>
              <a
                className="inline-flex h-11 items-center gap-2 rounded-md border border-neutral-300 bg-white px-4 text-sm font-semibold text-neutral-900 transition hover:border-neutral-500"
                href="#work"
              >
                <ArrowUpRight className="size-4" />
                View focus
              </a>
            </div>
          </div>

          <div className="hidden items-center md:flex lg:justify-end">
            <div className="w-full max-w-xl border border-neutral-900 bg-neutral-950 p-4 text-neutral-50 shadow-2xl">
              <div className="mb-4 flex items-center justify-between border-b border-neutral-800 pb-3">
                <div className="flex items-center gap-2">
                  <Terminal className="size-4 text-[#68d391]" />
                  <span className="font-mono text-sm text-neutral-300">software.profile</span>
                </div>
                <span className="rounded-sm bg-[#68d391] px-2 py-1 font-mono text-xs font-bold text-neutral-950">
                  ACTIVE
                </span>
              </div>

              <div className="grid gap-3">
                {profileCards.map((card) => (
                  <article
                    key={card.title}
                    className="border border-neutral-800 bg-neutral-900/80 p-4 transition hover:border-[#68d391] hover:bg-neutral-900"
                  >
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#68d391]">
                        {card.eyebrow}
                      </span>
                      <span className="h-px flex-1 bg-neutral-800" />
                    </div>
                    <h3 className="text-xl font-semibold text-white">{card.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-neutral-400">{card.text}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="border-b border-neutral-200 bg-white px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="section-label">Experience</p>
              <h2 className="mt-3 max-w-2xl text-3xl font-semibold text-neutral-950 sm:text-4xl">
                Engineering background with practical technical execution.
              </h2>
            </div>
            <p className="max-w-xl text-base leading-7 text-neutral-600">
              Technical operations, support, networks, automation and project execution.
              Direct, organized and solution-focused.
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            {experience.map((item) => (
              <details key={item.title} className="expand-card border border-neutral-200 bg-[#fbfaf7] p-6">
                <summary className="cursor-pointer list-none focus:outline-none">
                  <div className="mb-5 flex items-center justify-between gap-4">
                    <BriefcaseBusiness className="size-6 text-[#0f766e]" />
                    <span className="rounded-md bg-white px-3 py-1 text-sm font-semibold text-neutral-700 ring-1 ring-neutral-200">
                      {item.label}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-neutral-950">{item.title}</h3>
                  <p className="mt-1 text-sm font-semibold text-[#8a5a10]">{item.role}</p>
                  <p className="mt-4 text-base leading-7 text-neutral-600">{item.detail}</p>
                  <span className="mt-5 inline-flex text-sm font-semibold text-[#0f766e]">
                    Click to expand details
                  </span>
                </summary>
                <div className="mt-6 border-t border-neutral-200 pt-5">
                  <p className="text-base leading-8 text-neutral-700">{item.expanded}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="border-b border-neutral-200 bg-[#f3f7f6] px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="section-label">Skills</p>
          <div className="mt-3 grid gap-8 lg:grid-cols-[0.75fr_1.25fr]">
            <h2 className="text-3xl font-semibold text-neutral-950 sm:text-4xl">
              High-value technical range with project ownership.
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {focusAreas.map((group) => {
                const Icon = group.icon;

                return (
                  <details key={group.title} className="expand-card border border-neutral-200 bg-white p-5">
                    <summary className="cursor-pointer list-none focus:outline-none">
                      <div className="mb-4 flex items-center gap-3">
                        <span className="grid size-10 place-items-center rounded-md bg-[#dff3ed] text-[#0f766e]">
                          <Icon className="size-5" />
                        </span>
                        <h3 className="text-lg font-semibold text-neutral-950">{group.title}</h3>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {group.items.map((item) => (
                          <span
                            key={item}
                            className="rounded-md border border-neutral-200 bg-neutral-50 px-3 py-2 text-sm font-medium text-neutral-700"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                      <span className="mt-5 inline-flex text-sm font-semibold text-[#0f766e]">
                        Click to expand details
                      </span>
                    </summary>
                    <div className="mt-6 border-t border-neutral-200 pt-5">
                      <p className="text-base leading-8 text-neutral-700">{group.expanded}</p>
                    </div>
                  </details>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section id="work" className="border-b border-neutral-200 bg-white px-5 py-16 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-4">
          {highlights.map(([Icon, title, text]) => (
            <div key={title} className="flex gap-4">
              <Icon className="mt-1 size-6 shrink-0 text-[#9f1239]" />
              <div>
                <h3 className="font-semibold text-neutral-950">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-neutral-600">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {SHOW_PROJECTS_SECTION && (
        <section id="projects" className="border-b border-neutral-200 bg-[#111827] px-5 py-16 text-white sm:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="section-label section-label-dark">Projects</p>
                <h2 className="mt-3 max-w-2xl text-3xl font-semibold sm:text-4xl">
                  Project portfolio in progress.
                </h2>
              </div>
              <div className="max-w-xl">
                <p className="text-base leading-7 text-neutral-300">
                  This space will grow with real projects, new repositories and case studies
                  built around software, infrastructure, security, AI and technical operations.
                </p>
                <Link
                  className="mt-5 inline-flex h-11 items-center gap-2 rounded-md bg-[#68d391] px-4 text-sm font-semibold text-neutral-950 transition hover:bg-[#8ff0b8]"
                  href="/projects"
                >
                  Open projects page
                  <ArrowUpRight className="size-4" />
                </Link>
              </div>
            </div>

            <div className="grid gap-4 lg:grid-cols-3">
              {projectSlots.map((project) => {
                const Icon = project.icon;

                return (
                  <Link
                    key={project.title}
                    className="block border border-neutral-700 bg-[#172033] p-6 transition hover:-translate-y-1 hover:border-[#68d391] hover:bg-[#1f2c46]"
                    href="/projects"
                  >
                    <Icon className="size-7 text-[#68d391]" />
                    <h3 className="mt-5 text-xl font-semibold">{project.title}</h3>
                    <p className="mt-4 text-base leading-7 text-neutral-300">{project.description}</p>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <section id="contact" className="bg-[#f7f4ef] px-5 py-16 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-center">
          <div>
            <p className="section-label">Contact</p>
            <h2 className="mt-3 max-w-3xl text-3xl font-semibold text-neutral-950 sm:text-4xl">
              Software engineering, systems practice and AI-driven execution.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-neutral-700">
              Based in Mexico. Comfortable in English and Spanish. Interested in
              technology roles where software, systems, security and AI meet.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {contactLinks.map(([Icon, label, href]) => (
              <a
                key={label}
                className="flex h-12 items-center justify-between rounded-md border border-neutral-300 bg-white px-4 text-sm font-semibold text-neutral-900 transition hover:border-neutral-500"
                href={href}
              >
                <span className="flex items-center gap-3">
                  <Icon className="size-4 text-[#0f766e]" />
                  {label}
                </span>
                <ArrowUpRight className="size-4" />
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

import {
  ArrowUpRight,
  BadgeCheck,
  Briefcase,
  BriefcaseBusiness,
  Cloud,
  Database,
  GitBranch,
  Globe2,
  GraduationCap,
  Mail,
  Network,
  Server,
  ShieldCheck,
  Terminal,
  Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type IconItem = [LucideIcon, string, string];

const focusAreas = [
  {
    title: "Endpoint and MDM",
    icon: Wrench,
    items: ["Intune", "Device lifecycle", "Asset control", "Compliance checks"],
  },
  {
    title: "Infrastructure operations",
    icon: Server,
    items: ["Windows/Linux", "Servers", "Virtualization", "Production support"],
  },
  {
    title: "Security practice",
    icon: ShieldCheck,
    items: ["OWASP", "Threat modeling", "Secure architecture", "Web app security"],
  },
  {
    title: "Business technology",
    icon: BriefcaseBusiness,
    items: ["Procurement", "Logistics", "SLAs", "Stakeholder communication"],
  },
];

const experience = [
  {
    company: "EPODIUM INC",
    role: "Systems Engineer",
    period: "Current",
    detail:
      "MDM operations, IT procurement, international logistics, inventory control and security compliance across a global technology environment.",
  },
  {
    company: "IND Consulting",
    role: "IT Technician",
    period: "1 year",
    detail:
      "Production support for U.S. pharmaceutical clients, troubleshooting infrastructure and Java application issues with logs, SQL and Unix/Linux diagnostics.",
  },
  {
    company: "Instituto Tecnologico de Sonora",
    role: "Software Engineer",
    period: "Education",
    detail:
      "Software engineering background with enterprise architecture, analytical problem solving, Java, C, Python and microcontrollers.",
  },
];

const projectSlots = [
  {
    title: "Web security thesis",
    icon: ShieldCheck,
    description: "OWASP-based research focused on secure web application practices.",
  },
  {
    title: "Operations automation",
    icon: Terminal,
    description: "Scripting and workflows for IT diagnostics, reporting and repetitive tasks.",
  },
  {
    title: "AI and virtual lab work",
    icon: Cloud,
    description: "Experiments with AI agents, virtual machines and applied cybersecurity labs.",
  },
];

const metrics = [
  ["Systems", "Engineering"],
  ["MDM", "Operations"],
  ["Security", "Compliance"],
  ["EN/ES", "Communication"],
];

const highlights: IconItem[] = [
  [Network, "Network and Cisco devices", "Configuration, implementation and practical network troubleshooting."],
  [Database, "SQL and log analysis", "Root-cause work across application and infrastructure incidents."],
  [Globe2, "Global operations", "Procurement, logistics and coordination across different regions."],
  [GraduationCap, "Certifications", "Oracle OCI, project management and conversational English."],
];

const contactLinks: IconItem[] = [
  [Mail, "Email", "mailto:aldacoaguilerafabricio@gmail.com"],
  [Briefcase, "LinkedIn", "https://www.linkedin.com/"],
  [GitBranch, "GitHub", "https://github.com/"],
  [Globe2, "Resume", "#top"],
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
            {["Experience", "Skills", "Work", "Contact"].map((item) => (
              <a
                key={item}
                className="rounded-md px-3 py-2 text-sm font-medium text-neutral-700 transition hover:bg-white hover:text-neutral-950"
                href={`#${item.toLowerCase()}`}
              >
                {item}
              </a>
            ))}
          </div>
        </nav>

        <div
          id="top"
          className="relative mx-auto grid max-w-7xl gap-10 px-5 pb-10 pt-8 sm:px-8 md:pb-16 md:pt-14 lg:grid-cols-[1fr_0.9fr] lg:pb-20 lg:pt-20"
        >
          <div className="flex flex-col justify-center md:min-h-[500px]">
            <p className="mb-5 inline-flex w-fit items-center gap-2 rounded-md border border-[#d6c7a7] bg-white/80 px-3 py-2 text-sm font-semibold text-[#725514] shadow-sm">
              <BadgeCheck className="size-4" />
              Systems Engineer | IT Operations | Security
            </p>

            <h1 className="max-w-4xl text-4xl font-semibold leading-[1.05] text-neutral-950 sm:text-6xl lg:text-7xl">
              Technology operator focused on systems, endpoints and security.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-neutral-700 sm:text-lg">
              I manage devices, infrastructure, procurement workflows and production issues
              with a security-first mindset. I work fast, learn fast and take ownership until
              things are delivered.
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
                  <span className="font-mono text-sm text-neutral-300">systems.profile</span>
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
                {[
                  ["Current", "Systems Engineer at EPODIUM"],
                  ["Ops", "MDM + procurement + logistics"],
                  ["Support", "production incidents + SQL + logs"],
                  ["Security", "OWASP + compliance + threat modeling"],
                ].map(([key, value]) => (
                  <div
                    key={key}
                    className="grid grid-cols-[92px_1fr] items-center border border-neutral-800 bg-neutral-900 px-4 py-3 font-mono text-sm"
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

      <section id="experience" className="border-b border-neutral-200 bg-white px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="section-label">Experience</p>
              <h2 className="mt-3 max-w-2xl text-3xl font-semibold text-neutral-950 sm:text-4xl">
                Practical work across IT operations, support and security.
              </h2>
            </div>
            <p className="max-w-xl text-base leading-7 text-neutral-600">
              Real environments, real users, real delivery pressure. That is where I do
              my best work.
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            {experience.map((item) => (
              <article key={item.company} className="border border-neutral-200 bg-[#fbfaf7] p-6">
                <div className="mb-5 flex items-center justify-between gap-4">
                  <BriefcaseBusiness className="size-6 text-[#0f766e]" />
                  <span className="rounded-md bg-white px-3 py-1 text-sm font-semibold text-neutral-700 ring-1 ring-neutral-200">
                    {item.period}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-neutral-950">{item.company}</h3>
                <p className="mt-1 text-sm font-semibold text-[#8a5a10]">{item.role}</p>
                <p className="mt-4 text-base leading-7 text-neutral-600">{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="border-b border-neutral-200 bg-[#f3f7f6] px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="section-label">Skills</p>
          <div className="mt-3 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <h2 className="text-3xl font-semibold text-neutral-950 sm:text-4xl">
              Focused on technology that keeps businesses running.
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {focusAreas.map((group) => {
                const Icon = group.icon;

                return (
                  <article key={group.title} className="border border-neutral-200 bg-white p-5">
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
                  </article>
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

      <section className="border-b border-neutral-200 bg-[#111827] px-5 py-16 text-white sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="section-label section-label-dark">Projects</p>
              <h2 className="mt-3 max-w-2xl text-3xl font-semibold sm:text-4xl">
                Project case studies coming next.
              </h2>
            </div>
            <p className="max-w-xl text-base leading-7 text-neutral-300">
              I will add the real projects here with short writeups, screenshots and the
              technical decisions behind them.
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            {projectSlots.map((project) => {
              const Icon = project.icon;

              return (
                <article key={project.title} className="border border-neutral-700 bg-[#172033] p-6">
                  <Icon className="size-7 text-[#68d391]" />
                  <h3 className="mt-5 text-xl font-semibold">{project.title}</h3>
                  <p className="mt-4 text-base leading-7 text-neutral-300">{project.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-[#f7f4ef] px-5 py-16 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-center">
          <div>
            <p className="section-label">Contact</p>
            <h2 className="mt-3 max-w-3xl text-3xl font-semibold text-neutral-950 sm:text-4xl">
              Systems, security and operations work with ownership.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-neutral-700">
              Based in Mexico. Comfortable in English and Spanish. Interested in roles
              where technology, infrastructure and cybersecurity meet.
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

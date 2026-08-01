import type { Metadata } from "next";
import {
  ClipboardCheck,
  Database,
  FileText,
  HardDrive,
  LifeBuoy,
  Network,
  Router,
  Server,
  ShieldCheck,
  Terminal,
  Wrench,
} from "lucide-react";
import { FocusedProfilePage } from "../components/FocusedProfilePage";

export const metadata: Metadata = {
  title: "IT and Systems | Fabricio Aldaco Aguilera",
  description:
    "IT and systems-focused portfolio page for Fabricio Aldaco Aguilera, covering systems administration, networking, troubleshooting, endpoints, virtualization, SQL/log analysis and project management.",
};

export default function ITPage() {
  return (
    <FocusedProfilePage
      badge="IT Systems | Networks | Technical Operations"
      title="Software engineer with practical IT, systems and network operations experience."
      subtitle="This profile highlights the operational side: systems administration, troubleshooting, networking, endpoints, virtualization, documentation and project execution."
      profileName="it.profile"
      metrics={[
        ["SysAdmin", "Practice"],
        ["Network", "Implementation"],
        ["SQL", "Diagnostics"],
        ["PM", "Execution"],
      ]}
      terminalLines={[
        ["Systems", "Windows/Linux + servers + virtualization"],
        ["Networks", "Cisco basics + routing + firewall concepts"],
        ["Support", "logs + SQL + incident ownership"],
        ["Delivery", "project management + documentation + SLAs"],
      ]}
      focusEyebrow="IT Focus"
      focusTitle="Operational technology work with software-level problem solving."
      focusText="This route is for roles where reliability matters: support engineering, systems work, endpoint administration, network implementation and technical project ownership."
      tiles={[
        {
          title: "Systems administration",
          icon: Server,
          items: ["Windows/Linux", "Server basics", "Hardening", "Service diagnostics"],
        },
        {
          title: "Networking",
          icon: Network,
          items: ["Cisco devices", "Routing basics", "Firewall concepts", "Secure connectivity"],
        },
        {
          title: "Endpoint operations",
          icon: HardDrive,
          items: ["Device lifecycle", "Compliance checks", "Asset control", "Endpoint troubleshooting"],
        },
        {
          title: "Production support",
          icon: LifeBuoy,
          items: ["Incident ownership", "SLA awareness", "Stakeholder updates", "Escalation process"],
        },
        {
          title: "Diagnostics",
          icon: Database,
          items: ["SQL queries", "Log analysis", "Root cause", "Process monitoring"],
        },
        {
          title: "Project management",
          icon: ClipboardCheck,
          items: ["Planning", "Prioritization", "Documentation", "Execution follow-through"],
        },
      ]}
      proof={[
        {
          eyebrow: "Support",
          title: "Production troubleshooting",
          text: "Experience diagnosing application and infrastructure issues with SQL, logs and Unix/Linux environments.",
          icon: Terminal,
        },
        {
          eyebrow: "Systems",
          title: "Endpoint and server context",
          text: "Comfortable around operating systems, devices, servers, virtualization and practical administration.",
          icon: Wrench,
        },
        {
          eyebrow: "Networks",
          title: "Network implementation path",
          text: "Cisco devices, routing basics, firewall-level security and secure access are high-value growth areas.",
          icon: Router,
        },
        {
          eyebrow: "Process",
          title: "Documentation and delivery",
          text: "Strong project management instincts: organize the work, communicate clearly and finish cleanly.",
          icon: FileText,
        },
      ]}
      projects={[
        {
          title: "Systems diagnostics toolkit",
          text: "A project lane for scripts and notes that check services, logs, network state and common failures.",
          icon: Terminal,
        },
        {
          title: "Network implementation notes",
          text: "A project lane for diagrams, firewall rules, device configs and secure network planning.",
          icon: Network,
        },
        {
          title: "Endpoint compliance workflow",
          text: "A project lane for documenting device setup, verification checklists and operational handoff.",
          icon: ShieldCheck,
        },
      ]}
      ctaTitle="IT operations with software engineering discipline."
      ctaText="Best fit for IT engineer, systems engineer, support engineer, network technician or technical operations roles that reward fast learning and ownership."
    />
  );
}

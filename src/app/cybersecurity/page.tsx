import type { Metadata } from "next";
import {
  Activity,
  Bug,
  Cloud,
  Code2,
  Eye,
  FileSearch,
  LockKeyhole,
  Network,
  ShieldCheck,
} from "lucide-react";
import { FocusedProfilePage } from "../components/FocusedProfilePage";

export const metadata: Metadata = {
  title: "Cybersecurity | Fabricio Aldaco Aguilera",
  description:
    "Cybersecurity-focused portfolio page for Fabricio Aldaco Aguilera, covering OWASP, web application security, SecOps, network security, hardening, IAM and lab-driven learning.",
};

export default function CybersecurityPage() {
  return (
    <FocusedProfilePage
      badge="Cybersecurity | SecOps | Web Security"
      title="Software engineer focused on web security, SecOps fundamentals and defensive thinking."
      subtitle="This profile highlights cybersecurity through a software engineering lens: OWASP, secure architecture, threat modeling, systems hardening, network security and practical labs."
      profileName="security.profile"
      metrics={[
        ["OWASP", "Web apps"],
        ["SecOps", "Basics"],
        ["Network", "Security"],
        ["Labs", "VMs"],
      ]}
      terminalLines={[
        ["Web apps", "OWASP + secure architecture + threat modeling"],
        ["Hardening", "Windows/Linux baselines + secure configuration"],
        ["Network", "firewall logic + segmentation + Cisco fundamentals"],
        ["Monitoring", "SIEM basics + logs + incident thinking"],
      ]}
      focusEyebrow="Cybersecurity Focus"
      focusTitle="Security work grounded in software, systems and networks."
      focusText="The strongest angle is not pretending to be a senior pentester. It is secure engineering, practical SecOps, web app risk thinking and the ability to learn defensive tools fast."
      tiles={[
        {
          title: "Web application security",
          icon: Bug,
          items: ["OWASP Top 10", "Secure design", "Input validation", "Authentication risks"],
        },
        {
          title: "Threat modeling",
          icon: FileSearch,
          items: ["Data flows", "Trust boundaries", "Risk prioritization", "Mitigation planning"],
        },
        {
          title: "SecOps fundamentals",
          icon: Activity,
          items: ["Incident flow", "Log review", "Alert triage", "Documentation"],
        },
        {
          title: "Network security",
          icon: Network,
          items: ["Firewall rules", "Segmentation", "Cisco basics", "Secure remote access"],
        },
        {
          title: "Identity and access",
          icon: LockKeyhole,
          items: ["IAM basics", "Least privilege", "MFA", "Zero Trust concepts"],
        },
        {
          title: "Cloud and endpoint security",
          icon: Cloud,
          items: ["OCI basics", "Hardening", "Compliance checks", "EDR concepts"],
        },
      ]}
      proof={[
        {
          eyebrow: "Research",
          title: "OWASP-based thesis",
          text: "Security research around web applications using OWASP frameworks as the foundation.",
          icon: ShieldCheck,
        },
        {
          eyebrow: "Software",
          title: "Secure architecture mindset",
          text: "Software engineering background helps reason about attack surfaces, design flaws and safer implementations.",
          icon: Code2,
        },
        {
          eyebrow: "Operations",
          title: "Logs and production issues",
          text: "Support experience with logs, SQL and incidents translates naturally into monitoring and triage.",
          icon: Eye,
        },
        {
          eyebrow: "Networks",
          title: "Firewall-ready learning path",
          text: "Network implementation, Cisco fundamentals and firewall-level security are realistic quick-growth areas.",
          icon: Network,
        },
      ]}
      projects={[
        {
          title: "OWASP web security case study",
          text: "A project lane for documenting vulnerabilities, mitigations and secure architecture decisions.",
          icon: Bug,
        },
        {
          title: "Home or VM security lab",
          text: "A project lane for hardening, monitoring, firewall rules and incident-style notes in a controlled lab.",
          icon: ShieldCheck,
        },
        {
          title: "Security automation scripts",
          text: "A project lane for checks, reports, log parsing and AI-assisted security documentation.",
          icon: Activity,
        },
      ]}
      ctaTitle="Cybersecurity with software judgment and operational discipline."
      ctaText="Best fit for junior SecOps, web security, security analyst, secure software or technical support roles with a strong security angle."
    />
  );
}

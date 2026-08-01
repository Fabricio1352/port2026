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
    "Cybersecurity-focused portfolio page for Fabricio Aldaco Aguilera, covering network security, web security, access control, basic compliance frameworks, hardening and practical defensive operations.",
};

export default function CybersecurityPage() {
  return (
    <FocusedProfilePage
      badge="Cybersecurity | Networks | Web Security"
      title="Cybersecurity profile focused on networks, web applications and practical defensive controls."
      subtitle="This profile highlights security from a realistic engineering angle: secure networks, web application risk, access control, hardening, documentation and lightweight compliance practices that companies can actually maintain."
      profileName="security.profile"
      metrics={[
        ["Network", "Security"],
        ["Web", "OWASP"],
        ["Access", "Control"],
        ["Compliance", "Basics"],
      ]}
      terminalLines={[
        ["Networks", "segmentation + firewall logic + secure access"],
        ["Web apps", "OWASP + auth risks + secure design"],
        ["Controls", "MFA + least privilege + documentation"],
        ["Frameworks", "NIST/CIS-style basics + practical compliance"],
      ]}
      focusEyebrow="Cybersecurity Focus"
      focusTitle="Security that improves reliability without overcomplicating the operation."
      focusText="The focus is practical: reduce risk, document controls, improve access boundaries and understand how security fits into networks, applications, endpoints and daily operations."
      tiles={[
        {
          title: "Network security",
          icon: Network,
          items: ["Segmentation", "Firewall logic", "Secure remote access", "Traffic awareness"],
        },
        {
          title: "Web application security",
          icon: Bug,
          items: ["OWASP Top 10", "Authentication risks", "Input validation", "Secure design"],
        },
        {
          title: "Access control",
          icon: LockKeyhole,
          items: ["Least privilege", "MFA", "Role-based access", "Account hygiene"],
        },
        {
          title: "Security frameworks",
          icon: FileSearch,
          items: ["NIST basics", "CIS controls", "Policies", "Evidence gathering"],
        },
        {
          title: "Hardening and endpoints",
          icon: Cloud,
          items: ["Baseline checks", "Patch awareness", "Secure configs", "Endpoint controls"],
        },
        {
          title: "Detection and response",
          icon: Activity,
          items: ["Log review", "Alert triage", "Incident notes", "Escalation context"],
        },
      ]}
      proof={[
        {
          eyebrow: "Networks",
          title: "Security at the connectivity layer",
          text: "Network fundamentals, firewall logic, segmentation and secure access are treated as core security controls, not side notes.",
          icon: Network,
        },
        {
          eyebrow: "Web",
          title: "OWASP-based security thinking",
          text: "Web security direction based on common application risks, authentication weaknesses, secure architecture and threat documentation.",
          icon: ShieldCheck,
        },
        {
          eyebrow: "Operations",
          title: "Practical controls and evidence",
          text: "Security work needs evidence: configurations, screenshots, logs, policies, checklists and clear handoff notes.",
          icon: Eye,
        },
        {
          eyebrow: "Software",
          title: "Engineering judgment",
          text: "Software background helps reason about attack surfaces, design flaws, data flows and safer implementation decisions.",
          icon: Code2,
        },
      ]}
      projects={[
        {
          title: "Network security baseline",
          text: "A project lane for firewall logic, segmentation notes, secure access checks and network-risk documentation.",
          icon: Network,
        },
        {
          title: "OWASP web security case study",
          text: "A project lane for documenting web risks, mitigations, secure architecture choices and testing evidence.",
          icon: Bug,
        },
        {
          title: "Lightweight compliance checklist",
          text: "A project lane for NIST/CIS-style controls, evidence gathering, access reviews and practical security documentation.",
          icon: FileSearch,
        },
      ]}
      ctaTitle="Cybersecurity with practical controls, network awareness and engineering discipline."
      ctaText="Best fit for junior security, SecOps, web security, network security support or technical operations roles that need someone who can learn fast and document clearly."
    />
  );
}

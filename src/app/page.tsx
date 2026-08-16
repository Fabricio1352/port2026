import type { Metadata } from "next";
import {
  Award,
  Bot,
  Bug,
  Camera,
  ClipboardCheck,
  Database,
  FileText,
  GraduationCap,
  LifeBuoy,
  MonitorCog,
  Network,
  Router,
  Server,
  ShieldCheck,
} from "lucide-react";
import { FocusedProfilePage } from "./components/FocusedProfilePage";

export const metadata: Metadata = {
  title: "IT Engineering | Fabricio Aldaco Aguilera",
  description:
    "IT engineering portfolio page for Fabricio Aldaco Aguilera, focused on Microsoft 365, Entra ID, Intune, Microsoft Defender for Endpoint, Windows/Linux servers, VPN, networks, endpoint lifecycle, field technology, operational management and practical solution design.",
};

export default function Home() {
  return (
    <FocusedProfilePage
      badge="IT Engineering | Microsoft | Infrastructure"
      title="IT engineering for systems that need to work."
      subtitle="I work across Microsoft 365, Entra ID, Intune, Defender for Endpoint, Windows/Linux servers, VPN paths, networks, endpoints and field technology with an engineering mindset: understand the problem, design a clear path, implement it properly and leave it documented."
      profileName="systems.engineering"
      metrics={[
        ["Intune", "Endpoint solutions + administration"],
        ["MDE", "Company endpoint security"],
        ["Network", "Design + implementation"],
        ["Servers", "Service design + operations"],
      ]}
      terminalLines={[
        ["Microsoft", "M365 + Entra ID + Intune + Autopilot"],
        ["Security", "Defender for Endpoint + compliance + baselines"],
        ["Network", "Palo Alto GlobalProtect + DNS/DHCP + VLANs"],
        ["Systems", "Windows/Linux services + VMware/Hyper-V intermediate"],
        ["Apps", "Application troubleshooting + APIs + logs"],
        ["Support", "End-user OS + app + network support"],
      ]}
      focusEyebrow="IT Engineering Focus"
      focusTitle="Practical infrastructure work with design, ownership and problem solving."
      focusText="I design practical IT processes that make systems easier to manage, troubleshoot, secure and hand off."
      tiles={[
        {
          title: "Microsoft endpoint engineering",
          icon: MonitorCog,
          items: ["Intune MDM", "Autopilot OOBE", "Compliance policies", "Device lifecycle"],
        },
        {
          title: "Endpoint security posture",
          icon: ShieldCheck,
          items: ["Microsoft Defender", "Device risk", "Security baselines", "Hardening checks"],
        },
        {
          title: "Microsoft 365 operations",
          icon: ClipboardCheck,
          items: ["Entra ID users", "Groups/licenses", "Exchange/Outlook", "Admin workflows"],
        },
        {
          title: "Servers and virtualization",
          icon: Server,
          items: ["Windows Server", "Linux/systemd", "VMware/Hyper-V", "Service checks"],
        },
        {
          title: "Networks and connectivity",
          icon: Network,
          items: ["Palo Alto VPN", "Windows VPN", "DNS/DHCP", "Firewall rules"],
        },
        {
          title: "Field technology systems",
          icon: Camera,
          items: ["Laptop imaging", "IP cameras/NVR", "On-site checks", "Vendor follow-up"],
        },
        {
          title: "Application troubleshooting",
          icon: Bug,
          items: ["Postman", "Burp Suite", "APIs/URLs", "Logs and errors"],
        },
        {
          title: "Database systems",
          icon: Database,
          items: ["SQL troubleshooting", "Schema design", "App connections", "Data validation"],
        },
        {
          title: "IT and application support",
          icon: LifeBuoy,
          items: ["End-user support", "OS issues", "App support", "Network access"],
        },
      ]}
      proof={[
        {
          eyebrow: "Design",
          title: "Operational workflows that scale",
          text: "Able to convert repeated IT problems into clearer workflows: Autopilot readiness checks, device handoff criteria, inventory tracking, escalation notes and standards that make the next fix faster.",
          icon: ClipboardCheck,
        },
        {
          eyebrow: "Microsoft",
          title: "Endpoint management and security",
          text: "Hands-on direction around Intune, Autopilot, Microsoft Defender for Endpoint, Entra ID users/groups, compliance status, device lifecycle, access boundaries and Microsoft 365 administration.",
          icon: MonitorCog,
        },
        {
          eyebrow: "Infrastructure",
          title: "Servers, networks and services",
          text: "Comfortable validating Windows/Linux services, OS behavior, DNS/DHCP, VLAN and subnet behavior, VPN paths with Palo Alto GlobalProtect, firewall rules, Wi-Fi/LAN connectivity, virtualization environments and the dependencies between endpoints, servers and network services.",
          icon: Router,
        },
        {
          eyebrow: "Execution",
          title: "Ownership from issue to fix",
          text: "Strong fit for technical work that needs diagnosis, prioritization, documentation, stakeholder updates, vendor follow-up and clean closure; fast ramp-up into adjacent tools when the environment requires it.",
          icon: FileText,
        },
      ]}
      certifications={[
        {
          title: "Oracle Cloud Infrastructure Foundations",
          status: "Completed",
          text: "Completed OCI infrastructure learning with cloud fundamentals, compute, networking, storage, identity and core Oracle Cloud concepts.",
          icon: Award,
        },
        {
          title: "Cisco CCNA",
          status: "In progress",
          text: "Networking track in progress, focused on routing and switching fundamentals, subnetting, VLANs, network services, troubleshooting and secure connectivity design.",
          icon: Network,
        },
        {
          title: "Software Engineering — ITSON",
          status: "5 years completed",
          text: "Completed five years of software engineering studies at ITSON, building foundations in programming, databases, software architecture, systems thinking, networks and technical problem solving.",
          icon: GraduationCap,
        },
      ]}
      projects={[
        {
          title: "Endpoint lifecycle and compliance system",
          text: "A project lane for Intune and Autopilot workflows: OOBE readiness, enrollment checks, compliance policies, Defender status, inventory visibility, handoff criteria and repeatable provisioning.",
          icon: ShieldCheck,
          href: "/it/projects/endpoint-lifecycle-compliance",
        },
        {
          title: "Temporary access VPN with SoftEther SSTP",
          text: "Short-term remote employee VPN path through an authorized corporate IP, built to support urgent client setup windows, meet SLAs and avoid onboarding delays.",
          icon: Network,
          href: "/it/projects/temporary-access-vpn-softether-sstp",
        },
        {
          title: "On-site IT inventory security",
          text: "Physical IT inventory control designed around security compliance: camera coverage, controlled access, equipment handling, rack organization, evidence, accountability and site-level operating discipline.",
          icon: Camera,
          href: "/it/projects/on-site-it-inventory-security",
        },
        {
          title: "Hermes agentic automation infrastructure",
          text: "Server-hosted agentic system for connecting business tools, automating reports, creating ticket workflows, managing IT assets and running controlled operations from a secure sandbox.",
          icon: Bot,
          href: "/it/projects/hermes-agentic-automation-infrastructure",
        },
      ]}
      ctaTitle="IT engineering with range, structure and follow-through."
      ctaText="Best fit for roles that need more than ticket handling: Microsoft endpoint engineering, Intune/Defender operations, network engineering, infrastructure design, field technology management and practical solution design."
    />
  );
}

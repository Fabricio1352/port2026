import type { Metadata } from "next";
import {
  Camera,
  FileText,
  HardDrive,
  LifeBuoy,
  MonitorCog,
  Network,
  Router,
  Server,
  ShieldCheck,
  Terminal,
  Wrench,
} from "lucide-react";
import { FocusedProfilePage } from "../components/FocusedProfilePage";

export const metadata: Metadata = {
  title: "IT and Technical Operations | Fabricio Aldaco Aguilera",
  description:
    "IT and technical operations portfolio page for Fabricio Aldaco Aguilera, covering Microsoft 365, servers, networking, hardware, software, cameras, endpoints, troubleshooting and project execution.",
};

export default function ITPage() {
  return (
    <FocusedProfilePage
      badge="IT Operations | Microsoft | Infrastructure"
      title="Technical operations profile across Microsoft, servers, networks, endpoints, hardware and support."
      subtitle="This profile is the practical IT lane: Microsoft 365, endpoint management, servers, network troubleshooting, hardware/software support, camera systems, documentation and project execution."
      profileName="it.operations"
      metrics={[
        ["M365", "Admin"],
        ["Servers", "Ops"],
        ["Network", "Support"],
        ["Hardware", "Lifecycle"],
      ]}
      terminalLines={[
        ["Microsoft", "M365 + users + mail + endpoint workflows"],
        ["Servers", "Windows/Linux + services + virtualization basics"],
        ["Networks", "connectivity + routing basics + troubleshooting"],
        ["Field IT", "hardware + cameras + software + documentation"],
      ]}
      focusEyebrow="IT Focus"
      focusTitle="Operational technology work for environments where everything has to keep running."
      focusText="This route is for practical technical work: diagnose problems, configure tools, support users, document processes, coordinate vendors and keep hardware, software and infrastructure aligned with business needs."
      tiles={[
        {
          title: "Microsoft 365 and endpoints",
          icon: MonitorCog,
          items: ["Users/groups", "Outlook/Exchange", "MDM workflows", "Device compliance"],
        },
        {
          title: "Servers and virtualization",
          icon: Server,
          items: ["Windows/Linux", "Service checks", "VM basics", "Backups awareness"],
        },
        {
          title: "Networking",
          icon: Network,
          items: ["Connectivity", "Routing basics", "Firewall concepts", "Network troubleshooting"],
        },
        {
          title: "Hardware and lifecycle",
          icon: HardDrive,
          items: ["Imaging", "Provisioning", "Inventory", "Asset recovery"],
        },
        {
          title: "Software support",
          icon: LifeBuoy,
          items: ["Installations", "User issues", "Incident ownership", "Escalation"],
        },
        {
          title: "Cameras and physical tech",
          icon: Camera,
          items: ["Camera systems", "Field checks", "Connectivity", "Vendor coordination"],
        },
      ]}
      proof={[
        {
          eyebrow: "Troubleshooting",
          title: "Systems and network diagnostics",
          text: "Comfortable moving through connectivity issues, operating system behavior, services, logs, user reports and hardware symptoms.",
          icon: Terminal,
        },
        {
          eyebrow: "Infrastructure",
          title: "Server and endpoint context",
          text: "Practical understanding of devices, servers, virtualization basics, MDM workflows, compliance checks and operational handoff.",
          icon: Wrench,
        },
        {
          eyebrow: "Networks",
          title: "Connectivity and implementation support",
          text: "Able to support network implementation, routing basics, secure access, firewall concepts and physical connectivity checks.",
          icon: Router,
        },
        {
          eyebrow: "Process",
          title: "Documentation and project control",
          text: "Strong fit for IT work that requires checklists, user communication, vendor follow-up, asset tracking and delivery discipline.",
          icon: FileText,
        },
      ]}
      projects={[
        {
          title: "Endpoint provisioning workflow",
          text: "A project lane for imaging, Autopilot/MDM notes, verification checklists, compliance status and device handoff.",
          icon: ShieldCheck,
        },
        {
          title: "IT diagnostics toolkit",
          text: "A project lane for checking services, logs, network state, disk/memory health, software issues and common operational failures.",
          icon: Terminal,
        },
        {
          title: "Infrastructure and camera systems documentation",
          text: "A project lane for server notes, physical tech, cameras, connectivity diagrams, vendor coordination and maintenance records.",
          icon: Camera,
        },
      ]}
      ctaTitle="IT operations with broad technical range and delivery discipline."
      ctaText="Best fit for IT engineer, systems support, Microsoft 365/endpoint operations, infrastructure technician, network support or technical operations roles that need ownership and range."
    />
  );
}

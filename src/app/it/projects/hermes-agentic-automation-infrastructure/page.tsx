import type { Metadata } from "next";
import { Bot } from "lucide-react";
import { ProjectCasePage } from "../components/ProjectCasePage";

export const metadata: Metadata = {
  title: "Hermes Agentic Automation Infrastructure | Fabricio Aldaco Aguilera",
  description:
    "Case study for Hermes as a server-hosted agentic automation infrastructure for systems integration, reporting, ticket workflows, IT asset management and controlled operations.",
};

export default function HermesAgenticAutomationInfrastructurePage() {
  return (
    <ProjectCasePage
      eyebrow="Agentic systems | Automation infrastructure"
      title="Hermes agentic automation infrastructure."
      summary="A server-hosted automation layer for corporate operations: connecting systems, automating recurring reports, preparing ticket workflows, supporting IT asset management and coordinating controlled actions from a sandboxed agent runtime."
      status="Active automation platform"
      icon={Bot}
      stack={[
        "Hermes Agent",
        "Server sandbox",
        "Microsoft Graph",
        "Python automation",
        "Scheduled jobs",
        "Ticket workflows",
        "IT asset management",
      ]}
      problem="Operational teams often depend on disconnected tools: email, spreadsheets, ticket context, inventory files, knowledge notes and recurring reports. The work becomes slow when people have to manually collect data, format outputs, create follow-ups and keep track of what changed across systems."
      approach={[
        "Designed Hermes as an agentic automation layer running from a controlled server environment, with scoped tools, reusable workflows and clear approval boundaries for sensitive actions.",
        "Connected automation paths for Microsoft 365, reports, documentation, ticket creation workflows, inventory tracking and IT asset management instead of treating each task as a separate manual process.",
        "Used scheduled jobs and scripts to support recurring work such as monitoring, report generation, data collection and status summaries.",
        "Kept the architecture human-in-the-loop: the system prepares, validates and executes routine work while sensitive operations remain controlled and auditable.",
      ]}
      outcomes={[
        "Created a reusable automation infrastructure instead of one-off scripts scattered across individual tasks.",
        "Reduced manual reporting and follow-up work by connecting systems, data sources and output generation through one operating layer.",
        "Improved operational control with sandboxed execution, scoped access, logs, repeatable workflows and approval gates for higher-impact actions.",
      ]}
      mediaIntro="Simple architecture diagram showing how the agentic system connects operators, tools, Microsoft 365, ticket workflows, asset data, scheduled jobs and controlled outputs."
      gallery={[
        {
          title: "Agentic automation architecture",
          note: "Server-hosted Hermes architecture showing sandboxed execution, system integrations, reporting, ticket workflows, asset data and security controls.",
          imageSrc: "/projects/hermes-agentic-automation-infrastructure/architecture.svg",
          imageAlt: "Hermes agentic automation infrastructure diagram",
        },
      ]}
    />
  );
}

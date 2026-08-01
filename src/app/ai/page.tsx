import type { Metadata } from "next";
import {
  Bot,
  BrainCircuit,
  Code2,
  Database,
  GitBranch,
  Network,
  Server,
  Workflow,
} from "lucide-react";
import { FocusedProfilePage } from "../components/FocusedProfilePage";

export const metadata: Metadata = {
  title: "AI Engineering | Fabricio Aldaco Aguilera",
  description:
    "AI-focused portfolio page for Fabricio Aldaco Aguilera, covering AI infrastructure, agent creation, machine learning learning paths, hardware-aware deployments and real business implementation.",
};

export default function AIPage() {
  return (
    <FocusedProfilePage
      badge="AI Engineering | Agents | Infrastructure"
      title="AI engineering focused on infrastructure, agents and real business implementation."
      subtitle="This profile highlights AI as a practical engineering layer: agent creation, hardware-aware infrastructure, machine learning foundations and implementation patterns that can operate inside real companies."
      profileName="ai.engineering"
      metrics={[
        ["Agents", "Creation"],
        ["ML", "Learning"],
        ["Infra", "Hardware"],
        ["Business", "Adoption"],
      ]}
      terminalLines={[
        ["Agents", "tool use + memory + workflow orchestration"],
        ["Infra", "local compute + servers + deployment constraints"],
        ["ML path", "model concepts + evaluation + applied learning"],
        ["Company", "process fit + governance + measurable value"],
      ]}
      focusEyebrow="AI Focus"
      focusTitle="AI that connects models, infrastructure and business workflows."
      focusText="The goal is not just making prompts. The useful layer is designing agents and AI-enabled workflows that understand context, connect to tools, respect operational limits and solve real business problems."
      tiles={[
        {
          title: "Agent creation",
          icon: Bot,
          items: ["Tool-using agents", "Memory design", "Human-in-the-loop", "Workflow orchestration"],
        },
        {
          title: "AI infrastructure",
          icon: Server,
          items: ["Local compute", "GPU/CPU awareness", "Server environments", "Deployment constraints"],
        },
        {
          title: "Machine learning path",
          icon: BrainCircuit,
          items: ["ML courses", "Model concepts", "Evaluation basics", "Applied experiments"],
        },
        {
          title: "Enterprise implementation",
          icon: Workflow,
          items: ["Process mapping", "Governance", "Operational adoption", "Value measurement"],
        },
        {
          title: "Knowledge systems",
          icon: Database,
          items: ["RAG concepts", "Structured context", "Document workflows", "Searchable knowledge"],
        },
        {
          title: "Integration engineering",
          icon: Code2,
          items: ["APIs", "Internal tools", "Data flows", "Secure access"],
        },
      ]}
      proof={[
        {
          eyebrow: "Infrastructure",
          title: "Hardware-aware AI thinking",
          text: "Understanding that AI systems depend on compute, storage, networking, deployment environments and operational constraints.",
          icon: Server,
        },
        {
          eyebrow: "Agents",
          title: "Workflow-oriented design",
          text: "Focus on agents that plan, use tools, keep context and support human decisions instead of isolated one-off automations.",
          icon: Bot,
        },
        {
          eyebrow: "Learning",
          title: "Machine learning foundation",
          text: "Building the ML base through courses, model concepts, evaluation basics and applied experimentation.",
          icon: BrainCircuit,
        },
        {
          eyebrow: "Business",
          title: "Implementation mindset",
          text: "AI work should map to company processes, reduce friction, improve visibility and create value that can be explained.",
          icon: Network,
        },
      ]}
      projects={[
        {
          title: "AI agent operations platform",
          text: "A project lane for supervised agents that connect tools, context, memory and workflow execution.",
          icon: Bot,
        },
        {
          title: "Enterprise knowledge assistant",
          text: "A project lane for RAG-style document workflows, technical knowledge bases and source-grounded answers.",
          icon: GitBranch,
        },
        {
          title: "AI infrastructure lab",
          text: "A project lane for testing local compute, server setups, deployment constraints and AI system reliability.",
          icon: Server,
        },
      ]}
      ctaTitle="AI engineering with infrastructure awareness and business execution."
      ctaText="Best fit for work involving AI agents, internal platforms, knowledge systems, applied ML learning, infrastructure-aware deployment and real company adoption."
    />
  );
}

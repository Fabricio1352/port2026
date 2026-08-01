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
  title: "AI Automation | Fabricio Aldaco Aguilera",
  description:
    "AI-focused portfolio page for Fabricio Aldaco Aguilera, covering AI agents, automation, Python scripting, APIs, RAG concepts, virtual labs and workflow design.",
};

export default function AIPage() {
  return (
    <FocusedProfilePage
      badge="AI Automation | Agents | Software"
      title="AI-focused software engineer building agents, automations and practical workflows."
      subtitle="This profile highlights my direction in AI: agents, scripting, APIs, process automation and technical systems that turn repetitive work into reliable workflows."
      profileName="ai.profile"
      metrics={[
        ["AI", "Agents"],
        ["Python", "Scripting"],
        ["APIs", "Integration"],
        ["Labs", "VMs"],
      ]}
      terminalLines={[
        ["Agents", "task planning + tool use + workflow logic"],
        ["Automation", "Python scripts + APIs + repeatable processes"],
        ["Data", "RAG concepts + vector search + structured context"],
        ["Systems", "VM labs + local tools + infrastructure awareness"],
      ]}
      focusEyebrow="AI Focus"
      focusTitle="Automation with enough software and systems context to make it useful."
      focusText="I am not interested in AI as a toy. I care about agents, internal tools, scripts and workflows that reduce manual work and help technical teams move faster."
      tiles={[
        {
          title: "AI agents",
          icon: Bot,
          items: ["Tool-using agents", "Task decomposition", "Memory patterns", "Human-in-the-loop flows"],
        },
        {
          title: "Automation engineering",
          icon: Workflow,
          items: ["Python scripting", "API workflows", "Data cleanup", "Operational reporting"],
        },
        {
          title: "AI application patterns",
          icon: BrainCircuit,
          items: ["RAG concepts", "Prompt systems", "Vector databases", "Evaluation basics"],
        },
        {
          title: "Software integration",
          icon: Code2,
          items: ["REST APIs", "Webhooks", "Next.js", "Backend services"],
        },
        {
          title: "Lab infrastructure",
          icon: Server,
          items: ["Virtual machines", "Linux environments", "Local tools", "Service diagnostics"],
        },
        {
          title: "Network-aware AI",
          icon: Network,
          items: ["Secure connectivity", "Internal tools", "Access boundaries", "Automation safety"],
        },
      ]}
      proof={[
        {
          eyebrow: "Strength",
          title: "Fast technical learning",
          text: "Comfortable jumping into new tools, reading docs and turning unclear ideas into working workflows.",
          icon: BrainCircuit,
        },
        {
          eyebrow: "Foundation",
          title: "Software engineering",
          text: "Architecture, programming, APIs and analytical problem solving give the AI work a real technical base.",
          icon: Code2,
        },
        {
          eyebrow: "Systems",
          title: "Operational context",
          text: "Experience around servers, support, logs and systems helps build automations that survive real environments.",
          icon: Server,
        },
        {
          eyebrow: "Data",
          title: "Structured context",
          text: "SQL, documents, logs and technical records are natural inputs for AI-assisted tools and agents.",
          icon: Database,
        },
      ]}
      projects={[
        {
          title: "AI agent control panel",
          text: "A project lane for supervised agents that handle task planning, file analysis and workflow execution.",
          icon: Bot,
        },
        {
          title: "Operational automation scripts",
          text: "A project lane for Python scripts that reduce manual IT, reporting or data-entry work.",
          icon: Workflow,
        },
        {
          title: "Knowledge assistant with RAG",
          text: "A project lane for document search, structured memory and AI answers grounded in real sources.",
          icon: GitBranch,
        },
      ]}
      ctaTitle="AI work with software discipline and systems awareness."
      ctaText="Best fit for roles involving AI automation, internal tools, agent workflows, scripting, APIs and technical process improvement."
    />
  );
}

import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { ProjectCasePage } from "../components/ProjectCasePage";

export const metadata: Metadata = {
  title: "Endpoint Lifecycle and Compliance | Fabricio Aldaco Aguilera",
  description:
    "Case study for endpoint lifecycle, Intune, Autopilot, Microsoft Defender, compliance checks and repeatable provisioning workflows.",
};

export default function EndpointLifecycleCompliancePage() {
  return (
    <ProjectCasePage
      eyebrow="Endpoint engineering | Microsoft"
      title="Endpoint lifecycle and compliance system."
      summary="A Microsoft endpoint engineering lane for turning provisioning, compliance checks, handoff criteria and device visibility into a repeatable operational workflow."
      status="Project lane / actively evolving"
      icon={ShieldCheck}
      stack={[
        "Microsoft Intune",
        "Autopilot OOBE",
        "Defender for Endpoint",
        "Compliance policies",
        "Device lifecycle",
        "Inventory visibility",
        "Documentation",
      ]}
      problem="Endpoint work becomes fragile when every laptop is handled as an isolated ticket. Provisioning, compliance, security posture, inventory and handoff need one repeatable process that keeps both technical checks and business context visible."
      approach={[
        "Define readiness checks for Autopilot/OOBE, enrollment, user assignment, device compliance and handoff so each laptop follows a consistent path.",
        "Use Intune and Microsoft Defender for Endpoint context to track whether the device is manageable, compliant and aligned with security expectations before delivery.",
        "Connect inventory visibility with endpoint status so operations can understand what is available, what is assigned and what still needs action.",
        "Document the process in a way that supports handoff, escalation and future automation instead of leaving knowledge trapped in one-off troubleshooting.",
      ]}
      outcomes={[
        "Makes endpoint delivery more consistent across requests and reduces repeated manual decision-making.",
        "Improves visibility into compliance, device status and inventory readiness before handoff.",
        "Creates a foundation for automation around laptop provisioning, status reporting and operational follow-through.",
      ]}
      gallery={[]}
    />
  );
}

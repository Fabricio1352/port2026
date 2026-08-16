import type { Metadata } from "next";
import { Camera } from "lucide-react";
import { ProjectCasePage } from "../components/ProjectCasePage";

export const metadata: Metadata = {
  title: "On-site IT Inventory Security | Fabricio Aldaco Aguilera",
  description:
    "Case study for securing high-value client and internal IT inventory with CCTV, authorized access, security cages, rack organization and audit-ready physical controls.",
};

export default function OnSiteItInventorySecurityPage() {
  return (
    <ProjectCasePage
      eyebrow="Field technology | Compliance"
      title="On-site IT inventory security and controlled equipment handling."
      summary="A site-level security improvement for high-value client and internal IT inventory, turning an open-access storage room into a controlled environment with CCTV coverage, authorized entry, security cages, rack organization and evidence-ready operating discipline."
      status="Implemented / being documented"
      icon={Camera}
      stack={[
        "CCTV / NVR",
        "Controlled access",
        "Security cages",
        "IT inventory",
        "Equipment racks",
        "Asset handling",
        "Audit evidence",
        "Site operations",
      ]}
      problem="The office had high-value client and internal IT inventory stored without proper physical security controls. Equipment could be accessed by almost anyone, creating risk of internal or external theft, poor accountability and no reliable way to review what happened after an incident."
      approach={[
        "Defined a physical layout for the inventory room: secure inventory zone, laptop staging/workbench area, rack placement, authorized entry point and clear equipment flow.",
        "Implemented CCTV coverage over the inventory area, entry path and workbench so asset movement can be reviewed when needed.",
        "Added authorized access and security cages to limit who can enter the room and who can physically reach high-value client or internal equipment.",
        "Organized racks, network/security equipment and laptop handling areas so the room supports daily IT work without losing control, visibility or accountability.",
      ]}
      outcomes={[
        "Reduced risk of unauthorized access to client and internal IT assets.",
        "Created CCTV and access evidence so incidents can be reviewed instead of guessed after the fact.",
        "Turned the room into a controlled IT inventory environment with practical compliance, accountability and equipment handling discipline.",
      ]}
      mediaIntro="Simple layout and systems diagrams showing inventory placement, CCTV coverage, authorized access, rack location, laptop staging and equipment handling flow."
      gallery={[
        {
          title: "Physical security layout",
          note: "Visio-style floor plan showing the inventory cage, authorized entry, CCTV coverage, workbench, rack area, desks and Wi‑Fi coverage.",
          imageSrc: "/projects/on-site-it-inventory-security/physical-security-layout.svg",
          imageAlt: "On-site IT inventory security physical layout diagram",
        },
        {
          title: "Security systems diagram",
          note: "Systems view connecting CCTV, NVR, access logs, rack equipment, network paths and the admin workstation used for review.",
          imageSrc: "/projects/on-site-it-inventory-security/security-systems-diagram.svg",
          imageAlt: "On-site IT inventory security systems diagram",
        },
      ]}
    />
  );
}

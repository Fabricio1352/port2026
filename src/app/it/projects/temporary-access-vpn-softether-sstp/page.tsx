import type { Metadata } from "next";
import { Network } from "lucide-react";
import { ProjectCasePage } from "../components/ProjectCasePage";

export const metadata: Metadata = {
  title: "Temporary Access VPN with SoftEther SSTP | Fabricio Aldaco Aguilera",
  description:
    "Case study for a temporary remote employee VPN path using SoftEther SSTP, Palo Alto PA-440 controls and client-side validation to support urgent setup windows.",
};

export default function TemporaryAccessVpnSoftEtherSstpPage() {
  return (
    <ProjectCasePage
      eyebrow="Network engineering | Temporary access"
      title="Temporary access VPN with SoftEther SSTP."
      summary="A short-term VPN path for remote employees to work through an authorized corporate IP during urgent client setup windows, helping meet SLAs and avoid operational delays without turning the solution into a permanent broad-access tunnel."
      status="Built as an operational runbook"
      icon={Network}
      stack={[
        "SoftEther VPN",
        "SSTP",
        "Palo Alto PA-440",
        "Cisco ISR 1100",
        "Aruba switching",
        "Windows VPN",
        "PowerShell validation",
      ]}
      problem="During urgent remote setup situations, employees needed a controlled way to connect through a corporate-authorized IP so client onboarding requirements could be completed on time. The goal was to reduce delays, protect SLA commitments and keep the access path temporary and documented."
      approach={[
        "Designed the path around native Windows-compatible SSTP, keeping the employee-side connection simple while maintaining a controlled corporate network entry point.",
        "Mapped the network path from Telmex corporate modem to Cisco ISR 1100, Palo Alto PA-440, Aruba switching and the SoftEther VPN host.",
        "Used firewall-controlled access for the temporary window instead of leaving a broad permanent exposure in place.",
        "Documented the runbook, validation checks and evidence needed so the process can be repeated quickly during time-sensitive setup windows.",
      ]}
      outcomes={[
        "Helped keep urgent client setup work moving without waiting for normal network availability.",
        "Supported SLA-sensitive situations with a repeatable and documented access process.",
        "Kept the public-facing explanation focused on business continuity, temporary access and operational control.",
      ]}
      mediaIntro="Architecture, firewall and service screenshots that show the temporary access flow and validation points behind the solution."
      gallery={[
        {
          title: "Architecture diagram",
          note: "Public-safe diagram of the Telmex → Cisco ISR → PA-440 → Aruba → SoftEther access path.",
          imageSrc: "/projects/temporary-access-vpn/architecture.svg",
          imageAlt: "Temporary remote access VPN architecture diagram",
        },
        {
          title: "Windows VPN profile",
          note: "Client-side evidence showing native SSTP VPN configuration for the temporary access path.",
          imageSrc: "/projects/temporary-access-vpn/windows-vpn-profile.jpg",
          imageAlt: "Windows VPN SSTP profile screenshot",
        },
        {
          title: "Firewall control",
          note: "PA-440 console evidence showing controlled firewall and NAT handling for the access window.",
          imageSrc: "/projects/temporary-access-vpn/pa440-rules.jpg",
          imageAlt: "Palo Alto PA-440 firewall rule evidence",
        },
        {
          title: "VPN service status",
          note: "SoftEther Server Manager evidence showing the VPN service and listeners operational.",
          imageSrc: "/projects/temporary-access-vpn/softether-manager.jpg",
          imageAlt: "SoftEther VPN Server Manager screenshot",
        },
      ]}
    />
  );
}

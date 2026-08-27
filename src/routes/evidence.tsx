import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { EvidenceDoc } from "@/components/docs/evidence-doc";

export const Route = createFileRoute("/evidence")({ component: EvidencePage });

function EvidencePage() {
  return (
    <AppShell>
      <EvidenceDoc />
    </AppShell>
  );
}

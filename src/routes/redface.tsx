import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { RedfaceDoc } from "@/components/docs/redface-doc";

export const Route = createFileRoute("/redface")({ component: RedfacePage });

function RedfacePage() {
  return (
    <AppShell>
      <RedfaceDoc />
    </AppShell>
  );
}

"use client";

import { useRouter } from "next/navigation";
import { FunnelShell } from "@/components/funnel/FunnelShell";
import { DesignerWorkspace } from "@/components/designer/DesignerWorkspace";
import { Button } from "@/components/ui/Button";

export default function DesignPage() {
  const router = useRouter();

  return (
    <FunnelShell
      step="design"
      title="Place your logo"
      subtitle="Position branding on each item. Switch between products with the tabs above the canvas."
      footer={
        <>
          <Button variant="ghost" onClick={() => router.push("/catalog")}>
            Back
          </Button>
          <Button
            variant="flame"
            onClick={() => router.push("/quantity")}
            className="sm:min-w-40"
          >
            Continue
          </Button>
        </>
      }
    >
      <DesignerWorkspace />
    </FunnelShell>
  );
}

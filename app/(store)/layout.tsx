import { SiteHeader } from "@/components/store/SiteHeader";
import { SiteNav } from "@/components/store/SiteNav";

export default function StoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-dvh bg-white">
      <SiteHeader />
      <SiteNav />
      {children}
    </div>
  );
}

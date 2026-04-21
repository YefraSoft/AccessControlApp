import { ViewProvider } from "@/src/components/providers/ViewProvider";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ViewProvider>
      <div className="flex h-screen">{children}</div>
    </ViewProvider>
  );
}

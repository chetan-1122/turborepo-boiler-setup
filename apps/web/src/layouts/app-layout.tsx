import { useState } from "react";
import { Outlet, useNavigation } from "react-router";

import { Footer } from "@/layouts/layoutComponents/footer";
import { Header } from "@/layouts/layoutComponents/header";
import { Sidebar } from "@/layouts/layoutComponents/sidebar";

export function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigation = useNavigation();
  const isLoading = navigation.state !== "idle";

  return (
    <div className="flex h-svh overflow-hidden">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="relative flex min-w-0 flex-1 flex-col">
        <Header onMenuClick={() => setSidebarOpen(true)} />
        {isLoading && (
          <div className="bg-primary/20 absolute inset-x-0 top-14 z-40 h-0.5 overflow-hidden">
            <div className="bg-primary h-full w-1/3 animate-pulse" />
          </div>
        )}
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}

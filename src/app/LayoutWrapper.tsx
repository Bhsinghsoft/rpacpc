"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const noAuthRoutes = ["/login", "/register", "/emailverify", "/forgotpassword", "/resetpassword" ];
  const showAuthLayout = !noAuthRoutes.includes(pathname);

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);


  return showAuthLayout ? (
    <div className="dashboard-main relative flex min-h-screen overflow-x-hidden">
      {/* Sidebar */}

        
      
      <div
        className={`
        dashboard-left-bar  xl:static fixed top-0 left-0 z-50 h-full w-[280px] bg-white shadow-lg transition-transform duration-300
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"} xl:translate-x-0
        `}
      >
        <Sidebar onClose={() => setIsSidebarOpen(false)} />
      </div>

      {/* Content Area */}
      <div className="flex-1">
        <Topbar onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
          
         <main className=" sm:p-6 lg:p-8 w-full max-w-[100vw] overflow-x-hidden">{children}</main>
      </div>
    </div>
  ) : (
    <>{children}</>
  );
}

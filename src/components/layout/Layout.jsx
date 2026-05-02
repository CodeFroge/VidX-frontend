import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Outlet, useLocation } from "react-router-dom";

import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import Loader from "../common/Loader";

import "../../App.css";

const Layout = () => {
  const { isLoading } = useSelector((state) => state.ui);
  const location = useLocation();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  const closeSidebar = () => setSidebarOpen(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Close sidebar on route change for mobile UX
  useEffect(() => {
    closeSidebar();
  }, [location.pathname]);

  const shouldCollapseSidebar = isMobile || !sidebarOpen;
  const { user } = useSelector((state) => state.auth || {});
  const role = user?.role || "guest"; // ✅ FIXED
  return (
    <div className="app-root">
      <Navbar onToggleSidebar={toggleSidebar} />

      <div
        className={`app-body ${
          shouldCollapseSidebar ? "sidebar-collapsed" : ""
        }`}
      >
        {sidebarOpen && (
          <Sidebar isOpen={sidebarOpen} onClose={closeSidebar} role={role} />
        )}

        <main className="app-content">
          {isLoading ? <Loader /> : <Outlet />}
        </main>
      </div>
    </div>
  );
};

export default Layout;

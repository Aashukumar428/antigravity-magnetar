import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

function DashboardLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="dashboard-layout">

      <Sidebar isOpen={sidebarOpen} />

      <div className="dashboard-main">

        <Topbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

        <div className="dashboard-content">
          {children}
        </div>

      </div>

    </div>
  );
}

export default DashboardLayout;
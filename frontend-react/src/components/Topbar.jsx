import { useState } from "react";
import { useLocation } from "react-router-dom";
import {
  Menu,
  Search,
  Building2,
  BriefcaseBusiness,
  Bell,
  Moon,
  ChevronDown,
  User,
  Settings,
  History,
  LogOut
} from "lucide-react";

import { getUser, logout } from "../utils/authStorage";

function Topbar({ toggleSidebar }) {
  const user = getUser();

  const location = useLocation();

  const [showUserMenu, setShowUserMenu] =
    useState(false);

  const pageTitles = {
    "/": "Dashboard",
    "/workspace": "Workspace",
    "/customers": "Customers",
    "/items": "Items",
    "/quotations": "Quotations",
    "/sales-orders": "Sales Orders",
    "/invoices": "Invoices",
    "/payments": "Payments",
    "/reports": "Reports",
    "/warehouse": "Warehouse",
    "/purchase": "Purchase",
    "/roles": "Roles",
    "/settings": "Settings"
  };

  const pageTitle =
    pageTitles[location.pathname] ||
    "MAGNETAR ERP";

  const handleLogout = () => {
    logout();
    window.location.reload();
  };

  return (
    <header className="topbar">

      <div className="topbar-left">

        <button className="menu-toggle" onClick={toggleSidebar}>
          <Menu size={18} />
        </button>

        <h2>{pageTitle}</h2>

      </div>

      <div className="topbar-center">

        <div className="global-search">

          <Search size={16} />

          <input
            type="text"
            placeholder="Search anything..."
          />

        </div>

      </div>

      <div className="topbar-right">

        <button className="topbar-company">

          <Building2 size={15} />

          MAGNETAR

          <ChevronDown size={14} />

        </button>

        <button className="topbar-role">

          <BriefcaseBusiness size={15} />

          Sales Manager

          <ChevronDown size={14} />

        </button>

        <button className="topbar-icon">

          <Bell size={18} />

        </button>

        <button className="topbar-icon">

          <Moon size={18} />

        </button>

        <div
          className="user-menu-wrapper"
        >

          <button
            className="user-dropdown-trigger"
            onClick={() =>
              setShowUserMenu(
                !showUserMenu
              )
            }
          >

            <div className="avatar">
              {
                user?.full_name?.charAt(0)
              }
            </div>

            <div>

              <strong>
                {user?.full_name}
              </strong>

              <p>
                {user?.role}
              </p>

            </div>

            <ChevronDown size={14} />

          </button>

          {
            showUserMenu &&
            (
              <div className="user-dropdown">

                <button>

                  <User size={16} />

                  Profile

                </button>

                <button>

                  <Settings size={16} />

                  My Preferences

                </button>

                <button>

                  <Moon size={16} />

                  Switch Theme

                </button>

                <button>

                  <History size={16} />

                  Activity Log

                </button>

                <button
                  onClick={handleLogout}
                  className="logout-menu-btn"
                >

                  <LogOut size={16} />

                  Logout

                </button>

              </div>
            )
          }

        </div>

      </div>

    </header>
  );
}

export default Topbar;
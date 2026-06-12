import {
  LayoutDashboard,
  Users,
  Package,
  FileText,
  Receipt,
  Wallet,
  BarChart3,
  Warehouse,
  ShoppingCart,
  Shield,
  Settings
} from "lucide-react";

import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import ComingSoonModal from "./ComingSoonModal";

const menuGroups = [
  {
    title: "MAIN",
    items: [
      {
        label: "Dashboard",
        icon: LayoutDashboard,
        path: "/",
        enabled: true
      }
    ]
  },

  {
    title: "MASTERS",
    items: [
      {
        label: "Customers",
        icon: Users,
        path: "/customers",
        enabled: true
      },
      {
        label: "Items",
        icon: Package,
        path: "/items",
        enabled: true
      }
    ]
  },

  {
    title: "SALES",
    items: [
      {
        label: "Quotations",
        icon: FileText,
        path: "/quotations",
        enabled: true
      },
      {
        label: "Sales Orders",
        icon: Receipt,
        path: "/sales-orders",
        enabled: true
      },
      {
        label: "Invoices",
        icon: Receipt,
        path: "/invoices",
        enabled: true
      }
    ]
  },

  {
    title: "FINANCE",
    items: [
      {
        label: "Payments",
        icon: Wallet,
        path: "/payments",
        enabled: true
      },
      {
        label: "Reports",
        icon: BarChart3,
        path: "/reports",
        enabled: true
      }
    ]
  },

  {
    title: "COMING SOON",
    items: [
      {
        label: "Warehouse",
        icon: Warehouse,
        path: "/warehouse",
        enabled: false
      },
      {
        label: "Purchase",
        icon: ShoppingCart,
        path: "/purchase",
        enabled: false
      },
      {
        label: "Roles",
        icon: Shield,
        path: "/roles",
        enabled: false
      },
      {
        label: "Settings",
        icon: Settings,
        path: "/settings",
        enabled: false
      }
    ]
  }
];

function Sidebar() {
  const location = useLocation();
  const [modalOpen, setModalOpen] =
useState(false);

const [featureName, setFeatureName] =
useState("");

const [expandedItem, setExpandedItem] =
useState(null);

useEffect(
  () => {
    const activeComingSoonItem =
    menuGroups
      .flatMap(
        (group) => group.items
      )
      .find(
        (item) =>
          !item.enabled &&
          item.path === location.pathname
      );

    setExpandedItem(
      activeComingSoonItem
      ? activeComingSoonItem.label
      : null
    );
  },
  [location.pathname]
);

  return (
    <>
  <aside className="sidebar">

    <div className="sidebar-logo">

      <div className="logo-box">
        M
      </div>

      <div>
        <h3>MAGNETAR</h3>
        <p>ERP</p>
      </div>

    </div>

    {
      menuGroups.map(
        (group) => (
          <div
            key={group.title}
            className="sidebar-section"
          >

            <h4>
              {group.title}
            </h4>

            {
              group.items.map(
                (item) => {

                  const Icon =
                  item.icon;

                  if(item.enabled){

                    return (
                        <Link
                        key={item.label}
                        to={item.path}
                        className={
                            location.pathname === item.path
                            ?
                            "menu-item active"
                            :
                            "menu-item"
                        }
                        >
                        <Icon size={18}/>
                        {item.label}
                        </Link>
                    );
                    }

                    if(!item.enabled){

                      return (

                        <div key={item.label}>

                          <Link
                            to={item.path}
                            className={
                              location.pathname === item.path
                              ?
                              "menu-item disabled active"
                              :
                              "menu-item disabled"
                            }
                          >

                            <Icon size={18}/>

                            {item.label}

                          </Link>

                          {
                            expandedItem === item.label &&
                            (
                              <div className="coming-soon-panel">

                                <div className="coming-soon-line">

                                  <strong>
                                    Coming in Version 1.1
                                  </strong>

                                  <ul>

                                    <li>
                                      Multi Warehouse Support
                                    </li>

                                    <li>
                                      Stock Transfer
                                    </li>

                                    <li>
                                      Stock Ledger
                                    </li>

                                  </ul>

                                </div>

                              </div>
                            )
                          }

                        </div>
                      );
                    }
                }
              )
            }

          </div>
        )
      )
    }

  </aside>

  <ComingSoonModal
    open={modalOpen}
    feature={featureName}
    onClose={() =>
      setModalOpen(false)
    }
  />
  </>
);
}

export default Sidebar;

import { useMemo, useState, useEffect } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import CustomerFilters from "../components/CustomerFilters";
import CustomerTable from "../components/CustomerTable";
//import CustomerDetailsPanel from "../components/CustomerDetailsPanel";
import Customer360Panel from "../components/Customer360Panel";
import CustomerDrawer from "../components/CustomerDrawer";
import mockParties from "../data/mockParties";
import { Users, UserCheck, AlertCircle, IndianRupee, ShoppingBag, Truck, Box } from "lucide-react";

function CustomersPage() {
  const [selectedParty, setSelectedParty] = useState(null);
  const [drawerMode, setDrawerMode] = useState(null);
  const [prevParty, setPrevParty] = useState(null);
  const [prevMode, setPrevMode] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [partyType, setPartyType] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [flagFilter, setFlagFilter] = useState("All");
  const [sortConfig, setSortConfig] = useState({ key: "party_name", direction: "asc" });
  const [isTableExpanded, setIsTableExpanded] = useState(false);
  const [parties, setParties] = useState(mockParties);

  useEffect(() => {
    if (drawerMode) setPrevMode(drawerMode);
    if (selectedParty) setPrevParty(selectedParty);
  }, [drawerMode, selectedParty]);

  const searchLower = searchTerm.trim().toLowerCase();

  const filteredParties = useMemo(() => {
    return parties
      .filter((party) => {
        const searchableFields = [
          party.party_name,
          party.party_type,
          party.city,
          party.mobile,
          party.gstin,
          party.email,
          party.primary_contact,
          party.address,
        ]
          .filter(Boolean)
          .map((f) => f.toString().toLowerCase());

        const matchesSearch = !searchLower || searchableFields.some((f) => f.includes(searchLower));
        const matchesType = partyType === "All" || party.party_type === partyType;
        const matchesStatus = statusFilter === "All" || party.party_status === statusFilter;
        const matchesFlag =
          flagFilter === "All" ||
          (flagFilter === "GST" && Boolean(party.gstin)) ||
          (flagFilter === "Outstanding" && party.outstanding > 0);

        return matchesSearch && matchesType && matchesStatus && matchesFlag;
      })
      .sort((a, b) => {
        let aVal = a[sortConfig.key] ?? "";
        let bVal = b[sortConfig.key] ?? "";
        if (typeof aVal === "number" && typeof bVal === "number") {
          return sortConfig.direction === "asc" ? aVal - bVal : bVal - aVal;
        }
        aVal = aVal.toString().toLowerCase();
        bVal = bVal.toString().toLowerCase();
        return sortConfig.direction === "asc"
          ? aVal.localeCompare(bVal)
          : bVal.localeCompare(aVal);
      });
  }, [parties, searchLower, partyType, statusFilter, flagFilter, sortConfig]);

  const kpis = useMemo(() => {
    const active = parties.filter((p) => p.party_status === "ACTIVE").length;
    const overdue = parties.filter((p) => p.outstanding > 0 && p.payment_terms_days >= 60).length;
    const outstanding = parties.reduce((sum, p) => sum + p.outstanding, 0);
    const customers = parties.filter((p) => p.party_type === "Customer").length;
    const suppliers = parties.filter((p) => p.party_type === "Supplier").length;
    const distributors = parties.filter((p) => p.party_type === "Distributor").length;
    return { total: parties.length, active, overdue, outstanding, customers, suppliers, distributors };
  }, [parties]);

  const handleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === "asc" ? "desc" : "asc",
    }));
  };

  const handleSelectParty = (party) => {
    if (selectedParty?.party_id === party.party_id) {
      setSelectedParty(null);
      setDrawerMode(null);
    } else {
      setSelectedParty(party);
      setDrawerMode("view");
    }
  };

  const toggleTableExpand = () => setIsTableExpanded((prev) => !prev);

  return (
    <DashboardLayout>
      
      <div className="customers-shell">
        <div
            className={`customers-page ${
              isTableExpanded ? "table-expanded" : ""
            } ${drawerMode ? "party-selected" : ""}`}
          >

          {/* KPI Cards – collapses in expand mode */}
          <div className={`customer-kpis ${isTableExpanded ? "collapsed" : ""}`}>
            <div className="kpi-card">
              <div className="kpi-icon"><Users size={20} /></div>
              <div className="kpi-content">
                <h4>Total Parties</h4>
                <p>{kpis.total}</p>
              </div>
              <div className="kpi-stats">
                <span><ShoppingBag size={20} /> {kpis.customers}</span>
                <span><Truck size={20} /> {kpis.suppliers}</span>
                <span><Box size={20} /> {kpis.distributors}</span>
              </div>
            </div>
            <div className="kpi-card">
              <div className="kpi-icon"><UserCheck size={20} /></div>
              <div className="kpi-content">
                <h4>Active</h4>
                <p>{kpis.active}</p>
              </div>
            </div>
            <div className="kpi-card">
              <div className="kpi-icon"><AlertCircle size={20} /></div>
              <div className="kpi-content">
                <h4>Overdue</h4>
                <p>{kpis.overdue}</p>
              </div>
            </div>
            <div className="kpi-card">
              <div className="kpi-icon"><IndianRupee size={20} /></div>
              <div className="kpi-content">
                <h4>Outstanding</h4>
                <p>₹{kpis.outstanding.toLocaleString()}</p>
              </div>
            </div>
          </div>

          {/* Two‑column grid – right panel will align with left column's top */}
          <div
              className={`customers-grid ${
                drawerMode ? "drawer-open" : ""
              }`}
            >
            {/* Left column – now contains filters AND table */}
            <div className="customers-left-col">
              {/* Filters moved inside left column */}
              <CustomerFilters
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              partyType={partyType}
              onPartyTypeChange={setPartyType}
              statusFilter={statusFilter}
              onStatusFilterChange={setStatusFilter}
              flagFilter={flagFilter}
              onFlagFilterChange={setFlagFilter}

              onCreateParty={() => {
                setSelectedParty(null);
                setDrawerMode("create");
              }}

              disableCreate={
                drawerMode === "create"
              }
            />
              <div className="table-container">
                <CustomerTable
                  parties={filteredParties}
                  selectedPartyId={selectedParty?.party_id}
                  onSelect={handleSelectParty}
                  onSort={handleSort}
                  sortConfig={sortConfig}
                  onExpand={toggleTableExpand}
                  isExpanded={isTableExpanded}
                />
              </div>
            </div>
          </div>
        </div>
        
        <div className={`customers-right-col ${drawerMode ? "open" : ""}`}>
          <CustomerDrawer
            mode={drawerMode || prevMode}
            party={selectedParty || prevParty}
            onEdit={() => setDrawerMode("edit")}
            onClose={() => {
              setSelectedParty(null);
              setDrawerMode(null);
            }}
            onSave={(partyData) => {
              if (drawerMode === "edit") {
                setParties((prev) =>
                  prev.map((item) =>
                    item.party_id === partyData.party_id
                      ? partyData
                      : item
                  )
                );
                setSelectedParty(partyData);
              } else {
                setParties((prev) => [
                  partyData,
                  ...prev,
                ]);
                setSelectedParty(partyData);
              }
              setDrawerMode("view");
            }}
          />
        </div>
      </div>
    </DashboardLayout>
  );
}

export default CustomersPage;
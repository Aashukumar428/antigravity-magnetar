import { Search } from "lucide-react";

const partyTypes = [
  { label: "All", tone: "all", bgColor: "#f1f5f9", textColor: "#475569", activeBg: "#0f172a", activeText: "#ffffff" },
  { label: "Customer", tone: "customer", bgColor: "#eff6ff", textColor: "#2563eb", activeBg: "#2563eb", activeText: "#ffffff" },
  { label: "Supplier", tone: "supplier", bgColor: "#fff7ed", textColor: "#f97316", activeBg: "#f97316", activeText: "#ffffff" },
  { label: "Distributor", tone: "distributor", bgColor: "#f3e8ff", textColor: "#7c3aed", activeBg: "#7c3aed", activeText: "#ffffff" },
  { label: "School", tone: "school", bgColor: "#ecfdf5", textColor: "#16a34a", activeBg: "#16a34a", activeText: "#ffffff" },
  { label: "Government", tone: "government", bgColor: "#fef2f2", textColor: "#dc2626", activeBg: "#dc2626", activeText: "#ffffff" },
];

function CustomerFilters({
  searchTerm,
  onSearchChange,
  partyType,
  onPartyTypeChange,
  statusFilter,
  onStatusFilterChange,
  flagFilter,
  onFlagFilterChange,
  onCreateParty,
  disableCreate
}) {
  return (
    <div className="party-controls">
      <div className="customer-search-row">

        <div className="customer-search">

          <Search size={16} />

          <input
            type="text"
            value={searchTerm}
            placeholder="Search by name, city, address, mobile, GST, contact..."
            onChange={(event) =>
              onSearchChange(event.target.value)
            }
          />

        </div>

        <button
          type="button"
          className="new-party-btn"
          disabled={disableCreate}
          onClick={onCreateParty}
        >
          + New Party
        </button>

      </div>
      <div className="filter-groups">
        <div className="filter-group">
          <span className="filter-label">Party Type</span>
          <div className="filter-row">
            {partyTypes.map((type) => (
              <button
                key={type.label}
                type="button"
                className={`filter-pill ${type.tone}`}
                style={{
                  backgroundColor: partyType === type.label ? type.activeBg : type.bgColor,
                  color: partyType === type.label ? type.activeText : type.textColor,
                  border: partyType === type.label ? "none" : `1px solid ${type.textColor}20`,
                }}
                onClick={() => onPartyTypeChange(type.label)}
              >
                {type.label}
              </button>
            ))}
          </div>
        </div>

        <div className="filter-group">
          <span className="filter-label">Status</span>
          <div className="filter-row">
            {["All", "ACTIVE", "INACTIVE"].map((status) => {
              let bgColor = "#f8fafc";
              let textColor = "#64748b";
              let activeBg = "#0f172a";
              if (status === "ACTIVE") { bgColor = "#ecfdf5"; textColor = "#16a34a"; activeBg = "#16a34a"; }
              if (status === "INACTIVE") { bgColor = "#fef2f2"; textColor = "#dc2626"; activeBg = "#dc2626"; }
              if (status === "All") { bgColor = "#f1f5f9"; textColor = "#475569"; activeBg = "#0f172a"; }
              const isActive = statusFilter === status;
              return (
                <button
                  key={status}
                  type="button"
                  className={`filter-pill status ${isActive ? "active" : ""}`}
                  style={{
                    backgroundColor: isActive ? activeBg : bgColor,
                    color: isActive ? "#ffffff" : textColor,
                    border: isActive ? "none" : `1px solid ${textColor}20`,
                  }}
                  onClick={() => onStatusFilterChange(status)}
                >
                  {status === "All" ? "All" : status}
                </button>
              );
            })}
          </div>
        </div>

        <div className="filter-group">
          <span className="filter-label">Flags</span>
          <div className="filter-row">
            {["All", "GST", "Outstanding"].map((flag) => {
              let bgColor = "#f8fafc";
              let textColor = "#64748b";
              let activeBg = "#0f172a";
              if (flag === "GST") { bgColor = "#fefce8"; textColor = "#ca8a04"; activeBg = "#ca8a04"; }
              if (flag === "Outstanding") { bgColor = "#fef2f2"; textColor = "#dc2626"; activeBg = "#dc2626"; }
              if (flag === "All") { bgColor = "#f1f5f9"; textColor = "#475569"; activeBg = "#0f172a"; }
              const isActive = flagFilter === flag;
              return (
                <button
                  key={flag}
                  type="button"
                  className={`filter-pill flag ${isActive ? "active" : ""}`}
                  style={{
                    backgroundColor: isActive ? activeBg : bgColor,
                    color: isActive ? "#ffffff" : textColor,
                    border: isActive ? "none" : `1px solid ${textColor}20`,
                  }}
                  onClick={() => onFlagFilterChange(flag)}
                >
                  {flag}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CustomerFilters;
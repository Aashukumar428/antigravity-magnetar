import { Maximize2, Minimize2 } from "lucide-react";

const SortLines = ({ active, direction }) => {
  return (
    <span className="sort-lines">
      <span className={`sort-line ${active && direction === "asc" ? "active" : ""}`}></span>
      <span className={`sort-line ${active && direction === "desc" ? "active" : ""}`}></span>
    </span>
  );
};

const columns = [
  { label: "Party", key: "party_name" },
  { label: "City", key: "city" },
  { label: "Mobile", key: "mobile" },
  { label: "GST", key: "gstin" },
  { label: "Outstanding", key: "outstanding" },
  { label: "Status", key: "party_status" },
];

function CustomerTable({ parties, selectedPartyId, onSelect, onSort, sortConfig, onExpand, isExpanded }) {
  return (
    <div className="customer-table-card">
      <div className="customer-table-wrapper">
        <table className="customer-table">
          <thead>
            <tr>
              {columns.map((col) => (
                <th key={col.key}>
                  <button
                    type="button"
                    className={`table-sort ${sortConfig.key === col.key ? "active" : ""}`}
                    onClick={() => onSort(col.key)}
                  >
                    {col.label}
                    <SortLines active={sortConfig.key === col.key} direction={sortConfig.direction} />
                  </button>
                </th>
              ))}
              <th className="expand-cell">
                <button className="expand-table-btn" onClick={onExpand} title={isExpanded ? "Collapse" : "Expand"}>
                  {isExpanded ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
                </button>
              </th>
            </tr>
          </thead>
          <tbody>
            {parties.map((party) => (
              <tr
                key={party.party_id}
                className={selectedPartyId === party.party_id ? "selected" : ""}
                onClick={() => onSelect(party)}
              >
                <td>
                  <div className="party-cell">
                    <span className="selected-marker">▶</span>
                    <div>
                      <strong>{party.party_name}</strong>
                      <small>{party.party_type}</small>
                    </div>
                  </div>
                </td>
                <td>{party.city}</td>
                <td>{party.mobile}</td>
                <td>{party.gstin || "-"}</td>
                <td className="amount-cell">₹{party.outstanding.toLocaleString()}</td>
                <td>
                  <span className={`status-pill ${party.party_status === "ACTIVE" ? "active" : "inactive"}`}>
                    {party.party_status}
                  </span>
                </td>
                <td>{/* empty for actions column */}</td>
              </tr>
            ))}
            {parties.length === 0 && (
              <tr>
                <td colSpan={columns.length + 1} className="empty-table-cell">
                  No parties found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default CustomerTable;
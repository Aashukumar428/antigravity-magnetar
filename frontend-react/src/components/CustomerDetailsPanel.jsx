import { Keyboard, MoreVertical, Plus, X } from "lucide-react";
import { useState, useRef, useEffect } from "react";

function formatDate(value) {
  if (!value) return "-";
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}

function CustomerDetailsPanel({ party, onClose }) {
  const [showMoreActions, setShowMoreActions] = useState(false);
  const [showShortcuts, setShowShortcuts] = useState(false);
  const menuRef = useRef(null);
  const shortcutRef = useRef(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowMoreActions(false);
      }
      if (shortcutRef.current && !shortcutRef.current.contains(event.target)) {
        setShowShortcuts(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <aside className="customer-details-panel">
      <div className="drawer-header">
        <div>
          <span className="drawer-kicker">Party Profile</span>
          <h2>{party.party_name}</h2>
          <p>{party.party_type} · {party.city}</p>
        </div>
        <button type="button" className="drawer-close-btn" onClick={onClose} aria-label="Close party details">
          <X size={18} />
        </button>
      </div>

      <div className="detail-actions">
        <button className="primary-action-btn quote"><Plus size={16} /> Quote</button>
        <button className="mini-action-btn edit">Edit</button>
        <button className="mini-action-btn order">Order</button>
        <button className="mini-action-btn ledger">Ledger</button>
        <div className="more-actions-wrap" ref={menuRef}>
          <button
            type="button"
            className="icon-action-btn"
            onClick={() => setShowMoreActions((prev) => !prev)}
            aria-label="More party actions"
          >
            <MoreVertical size={17} />
          </button>
          {showMoreActions && (
            <div className="more-actions-menu">
              <button type="button">Archive</button>
              <button type="button" className="danger">Delete</button>
            </div>
          )}
        </div>
      </div>

      <div className="drawer-section">
        <h4>Overview</h4>
        <div className="detail-row">
          <span>Outstanding</span>
          <strong>₹{party.outstanding.toLocaleString()}</strong>
        </div>
        <div className="detail-row">
          <span>Credit Limit</span>
          <strong>₹{party.credit_limit.toLocaleString()}</strong>
        </div>
        <div className="detail-row">
          <span>Payment Terms</span>
          <strong>{party.payment_terms_days} Days</strong>
        </div>
        <div className="detail-row">
          <span>Party Type</span>
          <strong>{party.party_type}</strong>
        </div>
        <div className="detail-row">
          <span>GSTIN</span>
          <strong>{party.gstin || "-"}</strong>
        </div>
      </div>

      <div className="drawer-section">
        <h4>Contact</h4>
        <div className="detail-row">
          <span>Primary Contact</span>
          <strong>{party.primary_contact || "-"}</strong>
        </div>
        <div className="detail-row">
          <span>Mobile</span>
          <strong>{party.mobile}</strong>
        </div>
        <div className="detail-row">
          <span>Email</span>
          <strong>{party.email || "-"}</strong>
        </div>
      </div>

      <div className="drawer-section">
        <h4>Address & Activity</h4>
        <div className="detail-row stacked">
          <span>Address</span>
          <strong>{party.address}</strong>
        </div>
        <div className="detail-row">
          <span>Created Date</span>
          <strong>{formatDate(party.created_date)}</strong>
        </div>
        <div className="detail-row">
          <span>Last Transaction</span>
          <strong>{formatDate(party.last_transaction)}</strong>
        </div>
      </div>

      <div className="drawer-footer" ref={shortcutRef}>
        <button type="button" className="shortcut-trigger" onClick={() => setShowShortcuts((prev) => !prev)}>
          <Keyboard size={16} /> Shortcuts
        </button>
        {showShortcuts && (
          <div className="shortcut-popover">
            <p><strong>Ctrl + N</strong> New Party</p>
            <p><strong>Ctrl + F</strong> Search</p>
            <p><strong>Ctrl + E</strong> Edit</p>
            <p><strong>Ctrl + Q</strong> Quote</p>
          </div>
        )}
      </div>
    </aside>
  );
}

export default CustomerDetailsPanel;
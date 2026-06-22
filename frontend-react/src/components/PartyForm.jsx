import { useState } from "react";
import { X } from "lucide-react";

function PartyForm({ mode, party, onClose, onSave }) {
  const [formData, setFormData] = useState({
    party_name: party?.party_name || "",
    party_type: party?.party_type || "Customer",
    party_status: party?.party_status || "ACTIVE",

    mobile: party?.mobile || "",
    email: party?.email || "",
    primary_contact: party?.primary_contact || "",

    credit_limit: party?.credit_limit || "",
    payment_terms_days: party?.payment_terms_days || 30,
  });

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSave = () => {

    const newParty = {
  party_id: party?.party_id || Date.now(),

  party_name: formData.party_name,
  party_type: formData.party_type,
  party_status: formData.party_status,

  mobile: formData.mobile,
  email: formData.email,
  primary_contact: formData.primary_contact,

  credit_limit: Number(formData.credit_limit) || 0,
  payment_terms_days:
    Number(formData.payment_terms_days) || 30,

  outstanding: party?.outstanding || 0,

  city: party?.city || "-",

  gstin: party?.gstin || "",

  address: party?.address || "",

  created_date:
    party?.created_date ||
    new Date().toISOString(),

  last_transaction:
    party?.last_transaction ||
    new Date().toISOString(),

  contacts: party?.contacts || [],

  addresses: party?.addresses || [],

  gst_details: party?.gst_details || {},

  ledger: party?.ledger || [],

  orders: party?.orders || [],

  invoices: party?.invoices || [],

  payments: party?.payments || [],

  activity: party?.activity || [],
};

  onSave(newParty);
};

  return (
    <div className="party-form">

      <div className="drawer-header">
        <div>
          <span className="drawer-kicker">
            {mode === "create" ? "Create Party" : "Edit Party"}
          </span>

          <h2>
            {mode === "create"
              ? "New Party"
              : formData.party_name}
          </h2>
        </div>

        <button
          className="drawer-close-btn"
          onClick={onClose}
        >
          <X size={18} />
        </button>
      </div>

      {/* BASIC INFO */}

      <div className="party-section-card">
        <h4>Basic Information</h4>

        <div className="party-field">
          <label>Party Name</label>

          <input
            className="party-input"
            value={formData.party_name}
            onChange={(e) =>
              handleChange("party_name", e.target.value)
            }
          />
        </div>

        <div className="party-field">
          <label>Party Type</label>

          <select
            className="party-select"
            value={formData.party_type}
            onChange={(e) =>
              handleChange("party_type", e.target.value)
            }
          >
            <option>Customer</option>
            <option>Supplier</option>
            <option>Distributor</option>
            <option>School</option>
            <option>Government</option>
          </select>
        </div>

        <div className="party-field">
          <label>Status</label>

          <select
            className="party-select"
            value={formData.party_status}
            onChange={(e) =>
              handleChange("party_status", e.target.value)
            }
          >
            <option>ACTIVE</option>
            <option>INACTIVE</option>
          </select>
        </div>
      </div>

      {/* CONTACT */}

      <div className="party-section-card">
        <h4>Contact Information</h4>

        <div className="party-field">
          <label>Mobile</label>

          <input
            className="party-input"
            value={formData.mobile}
            onChange={(e) =>
              handleChange("mobile", e.target.value)
            }
          />
        </div>

        <div className="party-field">
          <label>Email</label>

          <input
            className="party-input"
            value={formData.email}
            onChange={(e) =>
              handleChange("email", e.target.value)
            }
          />
        </div>

        <div className="party-field">
          <label>Contact Person</label>

          <input
            className="party-input"
            value={formData.primary_contact}
            onChange={(e) =>
              handleChange("primary_contact", e.target.value)
            }
          />
        </div>
      </div>

      {/* COMMERCIAL */}

      <div className="party-section-card">
        <h4>Commercial</h4>

        <div className="party-field">
          <label>Credit Limit</label>

          <input
            className="party-input"
            value={formData.credit_limit}
            onChange={(e) =>
              handleChange("credit_limit", e.target.value)
            }
          />
        </div>

        <div className="party-field">
          <label>Payment Terms (Days)</label>

          <input
            className="party-input"
            value={formData.payment_terms_days}
            onChange={(e) =>
              handleChange(
                "payment_terms_days",
                e.target.value
              )
            }
          />
        </div>
      </div>

      {/* FOOTER */}

      <div className="party-form-footer">

        <button
          className="cancel-party-btn"
          onClick={onClose}
        >
          Cancel
        </button>

        <button
        className="save-party-btn"
        onClick={handleSave}
        >
        Save Party
        </button>

      </div>

    </div>
  );
}

export default PartyForm;
import { useState } from "react";
import {
  X,
  Plus,
  MoreVertical,
  FileText,
  Receipt,
  Wallet,
  Activity,
} from "lucide-react";

import CustomerTabs from "./CustomerTabs";
import PartyOverview from "./PartyOverview";
import PartyOrders from "./PartyOrders";
import PartyInvoices from "./PartyInvoices";
import PartyPayments from "./PartyPayments";
import PartyLedger from "./PartyLedger";
import PartyActivity from "./PartyActivity";
import PartyContacts from "./PartyContacts";
import PartyAddresses from "./PartyAddresses";
import PartyGST from "./PartyGST";
import PartyNotes from "./PartyNotes";

function Customer360Panel({ party, onClose, onEdit }) {
  const [activeTab, setActiveTab] = useState("overview");

  if (!party) return null;

  return (
    <aside className="customer-details-panel">

      <div className="drawer-header">
        <div>
          <span className="drawer-kicker">
            Party Profile
          </span>

          <h2>{party.party_name}</h2>

          <p>
            {party.party_type} • {party.city}
          </p>
        </div>

        <button
          type="button"
          className="drawer-close-btn"
          onClick={onClose}
        >
          <X size={18} />
        </button>
      </div>

      <div className="detail-actions">
        <button className="primary-action-btn quote">
          <Plus size={14} />
          Quote
        </button>

        <button className="mini-action-btn order">
          <Receipt size={14} />
          Order
        </button>

        <button className="mini-action-btn ledger">
          <Wallet size={14} />
          Ledger
        </button>

        <button className="mini-action-btn edit" onClick={onEdit}>
          <FileText size={14} />
          Edit
        </button>

        <button className="icon-action-btn">
          <MoreVertical size={15} />
        </button>
      </div>

      <div className="customer-tabs-wrapper">
        <CustomerTabs
            activeTab={activeTab}
            onTabChange={setActiveTab}
        />
        </div>

      {activeTab === "overview" && (
        <PartyOverview party={party} />
      )}

      {activeTab === "notes" && (
        <PartyNotes party={party} />
        )}

      {activeTab === "contacts" && (
        <PartyContacts party={party} />
        )}

        {activeTab === "addresses" && (
        <PartyAddresses party={party} />
        )}

        {activeTab === "gst" && (
        <PartyGST party={party} />
        )}

      {activeTab === "ledger" && (
        <PartyLedger party={party} />
        )}

      {activeTab === "orders" && (
        <PartyOrders />
   )}

      {activeTab === "invoices" && (
        <PartyInvoices />
      )}

      {activeTab === "payments" && (
        <PartyPayments />
      )}

      {activeTab === "activity" && (
        <PartyActivity />
      )}

    </aside>
  );
}

export default Customer360Panel;
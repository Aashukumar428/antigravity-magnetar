function CustomerTabs({ activeTab, onTabChange }) {
  const tabs = [
        "overview",
        "notes",
        "contacts",
        "addresses",
        "gst",
        "ledger",
        "orders",
        "invoices",
        "payments",
        "activity",
        ];

  return (
    <div className="customer-tabs">
      {tabs.map((tab) => (
        <button
          key={tab}
          type="button"
          className={`customer-tab ${
            activeTab === tab ? "active" : ""
          }`}
          onClick={() => onTabChange(tab)}
        >
          {tab.charAt(0).toUpperCase() + tab.slice(1)}
        </button>
      ))}
    </div>
  );
}

export default CustomerTabs;
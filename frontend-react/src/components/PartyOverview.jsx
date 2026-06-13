function PartyOverview({ party }) {
  if (!party) return null;

 const creditLimit = party.credit_limit || 0;

const outstanding = party.outstanding || 0;

const availableLimit = creditLimit - outstanding;

const utilization =
  creditLimit > 0
    ? Math.min(
        100,
        Math.round((outstanding / creditLimit) * 100)
      )
    : 0;

  return (
    <div className="overview-tab">

      <div className="overview-metrics">

  <div className="overview-metric outstanding">
    <span>Outstanding</span>
    <strong>
      ₹{outstanding.toLocaleString()}
    </strong>
  </div>

  <div className="overview-metric credit">
    <span>Credit Limit</span>
    <strong>
      ₹{creditLimit.toLocaleString()}
    </strong>
  </div>

  <div className="overview-metric available">
    <span>Available</span>
    <strong>
      ₹{availableLimit.toLocaleString()}
    </strong>
  </div>

  <div className="overview-metric terms">
    <span>Payment Terms</span>
    <strong>
      {party.payment_terms_days || 0} Days
    </strong>
  </div>

        </div>

        <div className="credit-utilization-card">

        <div className="utilization-header">
            <span>Credit Utilization</span>
            <strong>{utilization}%</strong>
        </div>

        <div className="utilization-track">
            <div
            className="utilization-fill"
            style={{
                width: `${utilization}%`,
            }}
            />
        </div>

        </div>

        <div className="business-snapshot">

        <h4>Business Snapshot</h4>

        <div className="snapshot-grid">

            <div className="snapshot-card">
            <span>Last Order</span>
            <strong>
                {party.last_transaction || "-"}
            </strong>
            </div>

            <div className="snapshot-card">
            <span>Status</span>
            <strong>
                {party.party_status}
            </strong>
            </div>

        </div>

        </div>

      <div className="drawer-section">
        <h4>Basic Information</h4>

        <div className="detail-row">
          <span>Party Type</span>
          <strong>{party.party_type}</strong>
        </div>

        <div className="detail-row">
          <span>GSTIN</span>
          <strong>{party.gstin || "-"}</strong>
        </div>

        <div className="detail-row">
          <span>PAN</span>
          <strong>{party.pan || "-"}</strong>
        </div>

        <div className="detail-row">
          <span>Status</span>
          <strong>{party.party_status}</strong>
        </div>
      </div>

      <div className="drawer-section">
        <h4>Contact Information</h4>

        <div className="detail-row">
          <span>Primary Contact</span>
          <strong>{party.primary_contact || "-"}</strong>
        </div>

        <div className="detail-row">
          <span>Mobile</span>
          <strong>{party.mobile || "-"}</strong>
        </div>

        <div className="detail-row">
          <span>Email</span>
          <strong>{party.email || "-"}</strong>
        </div>
      </div>

      <div className="drawer-section">
        <h4>Address & Activity</h4>

        <div className="detail-row">
          <span>Address</span>
          <strong>{party.address || "-"}</strong>
        </div>

        <div className="detail-row">
          <span>Created Date</span>
          <strong>{party.created_date || "-"}</strong>
        </div>

        <div className="detail-row">
          <span>Last Transaction</span>
          <strong>{party.last_transaction || "-"}</strong>
        </div>
      </div>

    </div>
  );
}

export default PartyOverview;
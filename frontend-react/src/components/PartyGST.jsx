function PartyGST({ party }) {
  return (
    <div className="party-tab-section">

      <div className="info-card">

        <h4>GST Information</h4>

        <div className="detail-row">
          <span>GSTIN</span>
          <strong>
            {party.gstin || "Not Available"}
          </strong>
        </div>

        <div className="detail-row">
          <span>Registration Type</span>
          <strong>Regular</strong>
        </div>

        <div className="detail-row">
          <span>State</span>
          <strong>
            {party.city || "-"}
          </strong>
        </div>

      </div>

    </div>
  );
}

export default PartyGST;
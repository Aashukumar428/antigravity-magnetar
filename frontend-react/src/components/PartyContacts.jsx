function PartyContacts({ party }) {
  return (
    <div className="party-tab-section">

      <div className="info-card">
        <h4>Primary Contact</h4>

        <div className="detail-row">
          <span>Contact Person</span>
          <strong>
            {party.primary_contact || "-"}
          </strong>
        </div>

        <div className="detail-row">
          <span>Mobile</span>
          <strong>
            {party.mobile || "-"}
          </strong>
        </div>

        <div className="detail-row">
          <span>Email</span>
          <strong>
            {party.email || "-"}
          </strong>
        </div>
      </div>

    </div>
  );
}

export default PartyContacts;
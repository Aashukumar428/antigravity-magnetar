function PartyAddresses({ party }) {
  return (
    <div className="party-tab-section">

      <div className="info-card">
        <h4>Billing Address</h4>

        <p className="address-text">
          {party.address || "No address available"}
        </p>
      </div>

      <div className="info-card">
        <h4>Shipping Address</h4>

        <p className="address-text">
          {party.address || "No address available"}
        </p>
      </div>

    </div>
  );
}

export default PartyAddresses;
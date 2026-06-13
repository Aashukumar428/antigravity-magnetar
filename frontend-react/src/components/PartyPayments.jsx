import mockPayments from "../data/mockPayments";

function PartyPayments() {
  return (
    <div className="payments-tab">

      <div className="tab-section-title">
        Recent Payments
      </div>

      {mockPayments.map((payment) => (
        <div
          key={payment.receipt_no}
          className="payment-card"
        >
          <div className="payment-card-top">
            <strong>{payment.receipt_no}</strong>

            <span
              className={`payment-mode ${payment.mode.toLowerCase()}`}
            >
              {payment.mode}
            </span>
          </div>

          <div className="payment-card-bottom">
            <span>{payment.date}</span>

            <strong>
              ₹{payment.amount.toLocaleString()}
            </strong>
          </div>
        </div>
      ))}

    </div>
  );
}

export default PartyPayments;
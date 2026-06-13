import mockInvoices from "../data/mockInvoices";

function PartyInvoices() {
  return (
    <div className="invoices-tab">

      <div className="tab-section-title">
        Recent Invoices
      </div>

      {mockInvoices.map((invoice) => (
        <div
          key={invoice.invoice_no}
          className="invoice-card"
        >
          <div className="invoice-card-top">
            <strong>{invoice.invoice_no}</strong>

            <span
              className={`invoice-status ${invoice.status.toLowerCase()}`}
            >
              {invoice.status}
            </span>
          </div>

          <div className="invoice-card-bottom">
            <span>{invoice.date}</span>

            <strong>
              ₹{invoice.amount.toLocaleString()}
            </strong>
          </div>
        </div>
      ))}

    </div>
  );
}

export default PartyInvoices;
import mockLedger from "../data/mockLedger";

function PartyLedger({ party }) {
  const totalDebit = mockLedger.reduce(
    (sum, row) => sum + row.debit,
    0
  );

  const totalCredit = mockLedger.reduce(
    (sum, row) => sum + row.credit,
    0
  );

  const currentBalance =
    mockLedger[mockLedger.length - 1]?.balance || 0;

  return (
    <div className="ledger-tab">

      <div className="ledger-summary">

        <div className="ledger-summary-card">
          <span>Outstanding</span>
          <strong>
            ₹{party.outstanding.toLocaleString()}
          </strong>
        </div>

        <div className="ledger-summary-card">
          <span>Total Debit</span>
          <strong>
            ₹{totalDebit.toLocaleString()}
          </strong>
        </div>

        <div className="ledger-summary-card">
          <span>Total Credit</span>
          <strong>
            ₹{totalCredit.toLocaleString()}
          </strong>
        </div>

        <div className="ledger-summary-card">
          <span>Balance</span>
          <strong>
            ₹{currentBalance.toLocaleString()}
          </strong>
        </div>

      </div>

      <div className="ledger-table">

        <div className="ledger-header">
          <span>Date</span>
          <span>Voucher</span>
          <span>Dr</span>
          <span>Cr</span>
          <span>Bal</span>
        </div>

        {mockLedger.map((row, index) => (
          <div
            key={index}
            className="ledger-row"
          >
            <span>{row.date}</span>

            <span>{row.voucher}</span>

            <span>
              {row.debit
                ? `₹${row.debit.toLocaleString()}`
                : "-"}
            </span>

            <span>
              {row.credit
                ? `₹${row.credit.toLocaleString()}`
                : "-"}
            </span>

            <span>
              ₹{row.balance.toLocaleString()}
            </span>
          </div>
        ))}

      </div>

    </div>
  );
}

export default PartyLedger;
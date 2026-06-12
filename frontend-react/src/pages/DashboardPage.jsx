import DashboardLayout from "../layouts/DashboardLayout";

function DashboardPage() {
  return (
    <DashboardLayout>

      <div className="dashboard-header-card">

        <div>
          <h1>
            Welcome to MAGNETAR ERP
          </h1>

          <p>
            Manage quotations, sales orders,
            invoices, payments and reports
            from one platform.
          </p>
        </div>

      </div>

      <div className="dashboard-grid">

        <div className="dashboard-card">
          <h3>Customers</h3>
          <p>0</p>
        </div>

        <div className="dashboard-card">
          <h3>Items</h3>
          <p>0</p>
        </div>

        <div className="dashboard-card">
          <h3>Invoices</h3>
          <p>0</p>
        </div>

        <div className="dashboard-card">
          <h3>Outstanding</h3>
          <p>₹0</p>
        </div>

      </div>

      <div className="dashboard-row">

        <div className="dashboard-panel">

          <h2>
            Recent Activity
          </h2>

          <div className="activity-item">
            No recent activity found
          </div>

          <div className="activity-item">
            Quotations will appear here
          </div>

          <div className="activity-item">
            Invoices will appear here
          </div>

        </div>

        <div className="dashboard-panel">

          <h2>
            Quick Actions
          </h2>

          <button className="action-btn">
            New Customer
          </button>

          <button className="action-btn">
            New Item
          </button>

          <button className="action-btn">
            New Quotation
          </button>

          <button className="action-btn">
            Create Invoice
          </button>

        </div>

      </div>

    </DashboardLayout>
  );
}

export default DashboardPage;
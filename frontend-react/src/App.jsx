import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import { FileCheck, ReceiptText, Wallet } from "lucide-react";

import { loginUser } from "./api/authApi";

import {
  saveAuth,
  getToken
} from "./utils/authStorage";

import DashboardPage from "./pages/DashboardPage";
import CustomersPage from "./pages/CustomersPage";
import ItemsPage from "./pages/ItemsPage";
import QuotationsPage from "./pages/QuotationsPage";
import SalesOrdersPage from "./pages/SalesOrdersPage";
import InvoicesPage from "./pages/InvoicesPage";
import PaymentsPage from "./pages/PaymentsPage";
import ReportsPage from "./pages/ReportsPage";

import WarehousePage from "./pages/WarehousePage";
import PurchasePage from "./pages/PurchasePage";
import RolesPage from "./pages/RolesPage";
import SettingsPage from "./pages/SettingsPage";
import WorkspacePage from "./pages/WorkspacePage";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });

  
  const [loading, setLoading] =
useState(false);

const [error, setError] =
useState("");



  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit =
async (e) => {

  e.preventDefault();

  try {

    setError("");

    setLoading(true);

    const data =
    await loginUser(
      formData.username,
      formData.password
    );

    saveAuth(
      data.token,
      data.user
    );

    window.location.reload();

    console.log(data);

  } catch(error){

    setError(
      error.message
    );

  } finally {

    setLoading(false);
  }
};

  return (
    <>
      {
        getToken()
          ?
          (
            <Routes>
              <Route
                path="/"
                element={
                  <ProtectedRoute>
                    <DashboardPage />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/workspace"
                element={<WorkspacePage />}
              />

              <Route
                path="/customers"
                element={
                  <ProtectedRoute>
                    <CustomersPage />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/items"
                element={
                  <ProtectedRoute>
                    <ItemsPage />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/quotations"
                element={
                  <ProtectedRoute>
                    <QuotationsPage />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/sales-orders"
                element={
                  <ProtectedRoute>
                    <SalesOrdersPage />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/invoices"
                element={
                  <ProtectedRoute>
                    <InvoicesPage />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/payments"
                element={
                  <ProtectedRoute>
                    <PaymentsPage />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/reports"
                element={
                  <ProtectedRoute>
                    <ReportsPage />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/warehouse"
                element={
                  <ProtectedRoute>
                    <WarehousePage />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/purchase"
                element={
                  <ProtectedRoute>
                    <PurchasePage />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/roles"
                element={
                  <ProtectedRoute>
                    <RolesPage />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/settings"
                element={
                  <ProtectedRoute>
                    <SettingsPage />
                  </ProtectedRoute>
                }
              />
            </Routes>
          )
          :
          (
            <div className="magnetar-login">
              {/* LEFT PANEL – Dark Theme with Lucide icons & module badges */}
              <div className="brand-panel dark">
                <div className="brand-header">
                  <h1>MAGNETAR ERP™</h1>
                  <div className="tagline">
                    Enterprise Resource Planning<br />for Sales, Finance & Operations
                  </div>
                  <div className="version-badge">Version 1.0</div>
                </div>

                <p className="brand-description">
                  Manage sales, finance and operations<br />
                  through a unified ERP platform built<br />
                  for growing businesses.
                </p>

                {/* Module badges – new section */}
                <div className="module-badges">
                  <span>Quotations</span>
                  <span>Sales Orders</span>
                  <span>Invoices</span>
                  <span>Payments</span>
                  <span>Reports</span>
                </div>

                <ul className="features-list">
                  <li className="feature-item">
                    <span className="feature-icon">
                      <FileCheck size={20} strokeWidth={2} />
                    </span>
                    Quotations to Orders
                  </li>
                  <li className="feature-item">
                    <span className="feature-icon">
                      <ReceiptText size={20} strokeWidth={2} />
                    </span>
                    Invoice & Billing
                  </li>
                  <li className="feature-item">
                    <span className="feature-icon">
                      <Wallet size={20} strokeWidth={2} />
                    </span>
                    Collections & Reporting
                  </li>
                </ul>

                {/* Clean platform stats – no fake numbers */}
                <div className="platform-stats">
                  <div className="stat-item">
                    <div className="stat-number">Sales</div>
                    <div className="stat-label">Quotations • Orders • Invoices</div>
                  </div>
                  <div className="stat-item">
                    <div className="stat-number">Finance</div>
                    <div className="stat-label">Payments • Ledger • Reports</div>
                  </div>
                  <div className="stat-item">
                    <div className="stat-number">Operations</div>
                    <div className="stat-label">Inventory • Warehouse • Users</div>
                  </div>
                </div>
              </div>

              {/* RIGHT PANEL – Login Form (unchanged, clean) */}
              <div className="form-panel">
                <div className="login-card">
                  <div className="card-header">
                    <h2>Welcome Back</h2>
                    <p>Sign in to access your workspace</p>
                  </div>

                  <form onSubmit={handleSubmit} className="login-form">
                    <div className="input-group">
                      <label htmlFor="username">Username</label>
                      <input
                        type="text"
                        id="username"
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        placeholder="e.g., admin@magnetar.com"
                        autoComplete="username"
                        required
                      />
                    </div>

                    <div className="input-group">
                      <label htmlFor="password">Password</label>
                      <input
                        type="password"
                        id="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="••••••••"
                        autoComplete="current-password"
                        required
                      />
                    </div>

                    {
                      error &&
                      (
                        <div
                          className="error-box"
                        >
                          {error}
                        </div>
                      )
                    }

                    <button
                      type="submit"
                      className="signin-btn"
                    >
                      {
                        loading
                          ?
                          "Signing In..."
                          :
                          "Access Workspace"
                      }
                    </button>
                  </form>

                  <div className="form-footer">
                    <a href="#">Forgot password?</a>
                    <span>•</span>
                    <a href="#">Contact support</a>
                  </div>
                </div>
              </div>
            </div>
          )
      }
    </>
  );
}

export default App;
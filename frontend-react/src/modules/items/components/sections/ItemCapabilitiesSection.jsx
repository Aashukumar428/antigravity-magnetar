import React from "react";
import { FileBox, Barcode, Image as ImageIcon } from "lucide-react";

export default function ItemCapabilitiesSection({
  draft,
  setDraft,
  setActiveTab,
}) {
  return (
    <>
      <h3
        className="section-title"
        style={{
          marginTop: "32px",
          marginBottom: "16px",
          fontSize: "15px",
          fontWeight: "600",
          color: "#0f172a",
          borderBottom: "1px solid #e2e8f0",
          paddingBottom: "8px",
        }}
      >
        ERP Capabilities
      </h3>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "16px",
        }}
      >
        {/* Capability: Inventory */}
        {draft.itemType !== "SERVICE" && (
          <div className="capability-card">
            <div className="capability-header">
              <div style={{ display: "flex" }}>
                <div className="capability-icon-wrap">
                  <FileBox size={18} />
                </div>
                <div>
                  <h4
                    style={{
                      margin: "0 0 4px 0",
                      fontSize: "14px",
                      color: "#0f172a",
                    }}
                  >
                    Inventory Tracking
                  </h4>
                  <p style={{ margin: 0, fontSize: "13px", color: "#64748b" }}>
                    Track stock, warehouse movements and reorder alerts.
                  </p>
                </div>
              </div>
              {!draft.trackInventory ? (
                <button
                  className="btn-action"
                  style={{
                    padding: "6px 12px",
                    background: "white",
                    border: "1px solid #e2e8f0",
                    borderRadius: "6px",
                    fontSize: "12px",
                    fontWeight: "600",
                    cursor: "pointer",
                  }}
                  onClick={() =>
                    setDraft((p) => ({
                      ...p,
                      trackInventory: true,
                    }))
                  }
                >
                  Enable
                </button>
              ) : (
                <button
                  className="btn-action"
                  style={{
                    padding: "6px 12px",
                    background: "#eff6ff",
                    color: "#3b82f6",
                    border: "none",
                    borderRadius: "6px",
                    fontSize: "12px",
                    fontWeight: "600",
                    cursor: "pointer",
                  }}
                  onClick={() =>
                    setDraft((p) => ({
                      ...p,
                      trackInventory: false,
                    }))
                  }
                >
                  Enabled
                </button>
              )}
            </div>
            <div
              className={`expandable-content ${draft.trackInventory ? "expanded" : ""}`}
            >
              <div className="expandable-inner">
                <div className="capability-content">
                  <div style={{ display: "flex", gap: "16px" }}>
                    <div className="form-group" style={{ flex: 1 }}>
                      <label
                        className="form-label"
                        style={{
                          display: "block",
                          marginBottom: "6px",
                          fontSize: "12px",
                        }}
                      >
                        Opening Stock
                      </label>
                      <input
                        type="number"
                        className="form-input"
                        placeholder="0"
                        style={{
                          width: "100%",
                          boxSizing: "border-box",
                          padding: "8px 12px",
                        }}
                      />
                    </div>
                    <div className="form-group" style={{ flex: 1 }}>
                      <label
                        className="form-label"
                        style={{
                          display: "block",
                          marginBottom: "6px",
                          fontSize: "12px",
                        }}
                      >
                        Reorder Level
                      </label>
                      <input
                        type="number"
                        className="form-input"
                        placeholder="Optional"
                        style={{
                          width: "100%",
                          boxSizing: "border-box",
                          padding: "8px 12px",
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Capability: Tax */}
        <div className="capability-card">
          <div className="capability-header">
            <div style={{ display: "flex" }}>
              <div className="capability-icon-wrap">
                <Barcode size={18} />
              </div>
              <div>
                <h4
                  style={{
                    margin: "0 0 4px 0",
                    fontSize: "14px",
                    color: "#0f172a",
                  }}
                >
                  Tax Configuration
                </h4>
                <p style={{ margin: 0, fontSize: "13px", color: "#64748b" }}>
                  Calculate GST automatically on invoices.
                </p>
              </div>
            </div>
            {!draft.addTax ? (
              <button
                className="btn-action"
                style={{
                  padding: "6px 12px",
                  background: "white",
                  border: "1px solid #e2e8f0",
                  borderRadius: "6px",
                  fontSize: "12px",
                  fontWeight: "600",
                  cursor: "pointer",
                }}
                onClick={() => setDraft((p) => ({ ...p, addTax: true }))}
              >
                Enable
              </button>
            ) : (
              <button
                className="btn-action"
                style={{
                  padding: "6px 12px",
                  background: "#eff6ff",
                  color: "#3b82f6",
                  border: "none",
                  borderRadius: "6px",
                  fontSize: "12px",
                  fontWeight: "600",
                  cursor: "pointer",
                }}
                onClick={() => setDraft((p) => ({ ...p, addTax: false }))}
              >
                Enabled
              </button>
            )}
          </div>
          <div
            className={`expandable-content ${draft.addTax ? "expanded" : ""}`}
          >
            <div className="expandable-inner">
              <div className="capability-content">
                <div style={{ display: "flex", gap: "16px" }}>
                  <div className="form-group" style={{ flex: 1 }}>
                    <label
                      className="form-label"
                      style={{
                        display: "block",
                        marginBottom: "6px",
                        fontSize: "12px",
                      }}
                    >
                      HSN/SAC Code
                    </label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Search HSN"
                      style={{
                        width: "100%",
                        boxSizing: "border-box",
                        padding: "8px 12px",
                      }}
                    />
                  </div>
                  <div className="form-group" style={{ flex: 1 }}>
                    <label
                      className="form-label"
                      style={{
                        display: "block",
                        marginBottom: "6px",
                        fontSize: "12px",
                      }}
                    >
                      GST Rate
                    </label>
                    <select
                      className="form-input"
                      style={{
                        width: "100%",
                        boxSizing: "border-box",
                        padding: "8px 12px",
                      }}
                    >
                      <option>Exempt</option>
                      <option>5%</option>
                      <option>12%</option>
                      <option>18%</option>
                      <option>28%</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Capability: Media */}
        <div className="capability-card">
          <div className="capability-header">
            <div style={{ display: "flex" }}>
              <div className="capability-icon-wrap">
                <ImageIcon size={18} />
              </div>
              <div>
                <h4
                  style={{
                    margin: "0 0 4px 0",
                    fontSize: "14px",
                    color: "#0f172a",
                  }}
                >
                  Media Assets
                </h4>
                <p style={{ margin: 0, fontSize: "13px", color: "#64748b" }}>
                  Attach product images, manuals and certificates.
                </p>
              </div>
            </div>
            <button
              className="btn-action"
              style={{
                padding: "6px 12px",
                background: "white",
                border: "1px solid #e2e8f0",
                borderRadius: "6px",
                fontSize: "12px",
                fontWeight: "600",
                cursor: "pointer",
              }}
              onClick={() => setActiveTab("media")}
            >
              View
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

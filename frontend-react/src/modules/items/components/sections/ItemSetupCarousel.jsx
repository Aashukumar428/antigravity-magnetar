import React from "react";
import { Box, Briefcase, FilePlus, ChevronRight } from "lucide-react";

export default function ItemSetupCarousel({
  draft,
  setDraft,
  setIsDirty,
  setupStep,
  setSetupStep,
  handleChange,
  handleCreateItem,
  nameInputRef,
  priceInputRef,
}) {
  const handleTemplateSelect = (template) => {
    const baseData = { ...draft };
    if (template === "PRODUCT") {
      baseData.itemType = "GOODS";
      baseData.trackInventory = true;
      baseData.addTax = true;
    } else if (template === "SERVICE") {
      baseData.itemType = "SERVICE";
      baseData.trackInventory = false;
      baseData.addTax = true;
    } else if (template === "BLANK") {
      baseData.itemType = "GOODS";
      baseData.trackInventory = false;
      baseData.addTax = false;
    }
    setDraft(baseData);
    setSetupStep(2);
    setIsDirty(true);
  };

  return (
    <div className="fade-in-container" style={{ height: "100%", padding: "var(--space-xl) var(--space-lg)", animation: "fadeIn 250ms ease-out" }}>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(5px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
      
      {/* STEP 1: TEMPLATE */}
      {setupStep === 1 && (
        <div className="type-selection-container" style={{ maxWidth: "400px", margin: "0 auto" }}>
          <h2
            style={{ margin: "0 0 8px 0", fontSize: "20px", color: "#0f172a" }}
          >
            Choose Template
          </h2>
          <p
            style={{
              margin: "0 0 24px 0",
              fontSize: "14px",
              color: "#64748b",
            }}
          >
            Start from a template to configure standard rules automatically.
          </p>

          <div
            className="type-selector-card"
            tabIndex={0}
            onClick={() => handleTemplateSelect("PRODUCT")}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleTemplateSelect("PRODUCT");
            }}
            style={{
              display: "flex",
              padding: "16px",
              border: "1px solid #e2e8f0",
              borderRadius: "12px",
              marginBottom: "12px",
              cursor: "pointer",
              alignItems: "center",
              gap: "16px",
              background: "white",
              transition: "all 0.2s",
              boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
            }}
          >
            <div
              className="type-icon"
              style={{
                background: "#eff6ff",
                color: "#3b82f6",
                padding: "12px",
                borderRadius: "8px",
              }}
            >
              <Box size={24} />
            </div>
            <div className="type-info" style={{ flex: 1 }}>
              <h3
                style={{
                  margin: "0 0 4px 0",
                  fontSize: "15px",
                  color: "#0f172a",
                }}
              >
                Inventory Product
              </h3>
              <p style={{ margin: 0, fontSize: "13px", color: "#64748b" }}>
                Physical items you buy, sell, and track.
              </p>
            </div>
            <ChevronRight size={20} color="#94a3b8" />
          </div>

          <div
            className="type-selector-card"
            tabIndex={0}
            onClick={() => handleTemplateSelect("SERVICE")}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleTemplateSelect("SERVICE");
            }}
            style={{
              display: "flex",
              padding: "16px",
              border: "1px solid #e2e8f0",
              borderRadius: "12px",
              marginBottom: "12px",
              cursor: "pointer",
              alignItems: "center",
              gap: "16px",
              background: "white",
              transition: "all 0.2s",
              boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
            }}
          >
            <div
              className="type-icon"
              style={{
                background: "#eff6ff",
                color: "#3b82f6",
                padding: "12px",
                borderRadius: "8px",
              }}
            >
              <Briefcase size={24} />
            </div>
            <div className="type-info" style={{ flex: 1 }}>
              <h3
                style={{
                  margin: "0 0 4px 0",
                  fontSize: "15px",
                  color: "#0f172a",
                }}
              >
                Service
              </h3>
              <p style={{ margin: 0, fontSize: "13px", color: "#64748b" }}>
                Intangible offerings without inventory.
              </p>
            </div>
            <ChevronRight size={20} color="#94a3b8" />
          </div>

          <div
            className="type-selector-card"
            tabIndex={0}
            onClick={() => handleTemplateSelect("BLANK")}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleTemplateSelect("BLANK");
            }}
            style={{
              display: "flex",
              padding: "16px",
              border: "1px solid #e2e8f0",
              borderRadius: "12px",
              marginBottom: "12px",
              cursor: "pointer",
              alignItems: "center",
              gap: "16px",
              background: "#f8fafc",
              transition: "all 0.2s",
            }}
          >
            <div
              className="type-icon"
              style={{
                background: "#e2e8f0",
                color: "#64748b",
                padding: "12px",
                borderRadius: "8px",
              }}
            >
              <FilePlus size={24} />
            </div>
            <div className="type-info" style={{ flex: 1 }}>
              <h3
                style={{
                  margin: "0 0 4px 0",
                  fontSize: "15px",
                  color: "#475569",
                }}
              >
                Blank Item
              </h3>
              <p style={{ margin: 0, fontSize: "13px", color: "#64748b" }}>
                Start from scratch with no defaults.
              </p>
            </div>
            <ChevronRight size={20} color="#94a3b8" />
          </div>

          <div className="carousel-dots">
            <div
              className={`carousel-dot ${setupStep === 1 ? "active" : ""}`}
            ></div>
            <div
              className={`carousel-dot ${setupStep === 2 ? "active" : ""}`}
            ></div>
            <div
              className={`carousel-dot ${setupStep === 3 ? "active" : ""}`}
            ></div>
          </div>
          </div>
      )}

      {/* STEP 2: NAME */}
      {setupStep === 2 && (
        <div className="quick-entry-view" style={{ maxWidth: "400px", margin: "0 auto", animation: "fadeIn 250ms ease-out" }}>
          <h2 style={{ margin: "0 0 8px 0", fontSize: "20px", color: "#0f172a" }}>
            Basic Details
          </h2>
          <p
            style={{
              fontSize: "14px",
              color: "#64748b",
              marginBottom: "24px",
            }}
          >
            The name that will appear on invoices and reports.
          </p>

          <div className="form-group" style={{ marginBottom: "16px" }}>
            <input
              ref={nameInputRef}
              type="text"
              className="form-input"
              name="itemName"
              value={draft.itemName}
              onChange={handleChange}
              placeholder={
                draft.itemType === "SERVICE"
                  ? "Enter service name (e.g. Website Maintenance)"
                  : "Enter item name (e.g. Dell Latitude Laptop)"
              }
              style={{
                padding: "12px 16px",
                fontSize: "16px",
                width: "100%",
                boxSizing: "border-box",
              }}
            />
          </div>

          <div style={{ display: "flex", gap: "12px", marginTop: "24px" }}>
            <button
              className="cancel-party-btn"
              onClick={() => setSetupStep(1)}
              style={{
                flex: 1,
                padding: "12px",
                background: "transparent",
                border: "1px solid #e2e8f0",
                borderRadius: "6px",
                cursor: "pointer",
                fontWeight: "500",
              }}
            >
              ◀ Previous
            </button>
            <button
              className="btn-primary"
              onClick={() => setSetupStep(3)}
              disabled={!draft.itemName}
              style={{
                flex: 2,
                padding: "12px",
                background: draft.itemName ? "#2563eb" : "#94a3b8",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: draft.itemName ? "pointer" : "not-allowed",
                fontWeight: "500",
              }}
            >
              Next ▶
            </button>
          </div>

          <div className="carousel-dots">
            <div
              className={`carousel-dot ${setupStep === 1 ? "active" : ""}`}
            ></div>
            <div
              className={`carousel-dot ${setupStep === 2 ? "active" : ""}`}
            ></div>
            <div
              className={`carousel-dot ${setupStep === 3 ? "active" : ""}`}
            ></div>
          </div>
        </div>
      )}

      {/* STEP 3: PRICING */}
      {setupStep === 3 && (
        <div className="quick-entry-view" style={{ maxWidth: "400px", margin: "0 auto", animation: "fadeIn 250ms ease-out" }}>
          <h2 style={{ margin: "0 0 8px 0", fontSize: "20px", color: "#0f172a" }}>
            Pricing
          </h2>
          <p
            style={{
              fontSize: "14px",
              color: "#64748b",
              marginBottom: "24px",
            }}
          >
            Set the default selling price for {draft.itemName || "this item"}.
          </p>

          <div className="form-group" style={{ marginBottom: "16px" }}>
            <label
              className="form-label"
              style={{
                display: "block",
                marginBottom: "6px",
                fontSize: "13px",
                fontWeight: "600",
              }}
            >
              Selling Price
            </label>
            <input
              ref={priceInputRef}
              type="number"
              className="form-input"
              name="sellingPrice"
              value={draft.sellingPrice}
              onChange={handleChange}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleCreateItem();
              }}
              placeholder="₹ 0.00"
              style={{
                padding: "12px 16px",
                fontSize: "16px",
                width: "100%",
                boxSizing: "border-box",
              }}
            />
          </div>

          <div style={{ display: "flex", gap: "12px", marginTop: "24px" }}>
            <button
              className="cancel-party-btn"
              onClick={() => setSetupStep(2)}
              style={{
                flex: 1,
                padding: "12px",
                background: "transparent",
                border: "1px solid #e2e8f0",
                borderRadius: "6px",
                cursor: "pointer",
                fontWeight: "500",
              }}
            >
              ◀ Previous
            </button>
            <button
              className="btn-primary"
              onClick={handleCreateItem}
              style={{
                flex: 2,
                padding: "12px",
                background: "#2563eb",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                fontWeight: "500",
              }}
            >
              Create Item
            </button>
          </div>
          <div style={{ textAlign: "center", marginTop: "16px" }}>
            <span
              style={{
                fontSize: "13px",
                color: "#64748b",
                cursor: "pointer",
                textDecoration: "underline",
              }}
              onClick={handleCreateItem}
            >
              Skip pricing for now
            </span>
          </div>

          <div className="carousel-dots">
            <div
              className={`carousel-dot ${setupStep === 1 ? "active" : ""}`}
            ></div>
            <div
              className={`carousel-dot ${setupStep === 2 ? "active" : ""}`}
            ></div>
            <div
              className={`carousel-dot ${setupStep === 3 ? "active" : ""}`}
            ></div>
          </div>
        </div>
      )}
    </div>
  );
}

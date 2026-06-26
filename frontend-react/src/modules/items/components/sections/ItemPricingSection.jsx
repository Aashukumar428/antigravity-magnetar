import React from "react";
import { Tag } from "lucide-react";

export default function ItemPricingSection({ draft, handleChange }) {
  return (
    <div style={{ padding: "24px 0" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "24px" }}>
        <Tag size={20} color="#0f172a" />
        <h3 style={{ fontSize: "16px", fontWeight: "bold", margin: 0, color: "#0f172a" }}>
          Pricing Setup
        </h3>
      </div>
      
      <div style={{ display: "flex", gap: "24px" }}>
        <div className="form-group" style={{ flex: 1 }}>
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
            type="number"
            className="form-input"
            name="sellingPrice"
            value={draft.sellingPrice}
            onChange={handleChange}
            placeholder="₹ 0.00"
            style={{
              padding: "12px 16px",
              fontSize: "16px",
              width: "100%",
              boxSizing: "border-box",
            }}
          />
        </div>
        
        <div className="form-group" style={{ flex: 1 }}>
          <label
            className="form-label"
            style={{
              display: "block",
              marginBottom: "6px",
              fontSize: "13px",
              fontWeight: "600",
            }}
          >
            Cost Price
          </label>
          <input
            type="number"
            className="form-input"
            name="costPrice"
            value={draft.costPrice || ""}
            onChange={handleChange}
            placeholder="₹ 0.00"
            style={{
              padding: "12px 16px",
              fontSize: "16px",
              width: "100%",
              boxSizing: "border-box",
            }}
          />
        </div>
      </div>
    </div>
  );
}

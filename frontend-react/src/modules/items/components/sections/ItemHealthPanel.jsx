import React from "react";

export default function ItemHealthPanel({ health }) {
  const { semanticStatus, statusMessage, statusColor, nextMilestone, estimatedEffort } = health;

  return (
    <div style={{
      background: "white",
      border: "1px solid #e2e8f0",
      borderRadius: "8px",
      padding: "12px 16px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <div style={{
          width: "12px",
          height: "12px",
          borderRadius: "50%",
          background: statusColor
        }} />
        <div>
          <h3 style={{ margin: "0 0 2px 0", fontSize: "14px", color: "#0f172a", fontWeight: "600" }}>
            {semanticStatus}
          </h3>
          <p style={{ margin: 0, fontSize: "12px", color: "#64748b" }}>
            {statusMessage}
          </p>
        </div>
      </div>
      
      {nextMilestone && (
        <div style={{ textAlign: "right" }}>
          <p style={{ margin: "0 0 2px 0", fontSize: "10px", color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.5px" }}>Next Milestone</p>
          <p style={{ margin: 0, fontSize: "13px", color: "#475569", fontWeight: "500" }}>{nextMilestone} <span style={{color: "#94a3b8", fontWeight: "normal"}}>({estimatedEffort})</span></p>
        </div>
      )}
    </div>
  );
}

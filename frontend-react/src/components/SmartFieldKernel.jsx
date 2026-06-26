import React, { useState, useEffect, useRef } from "react";
import { Check, AlertTriangle } from "lucide-react";
import { entityRepository } from "../platform/repositories/MockEntityRepository";

export default function SmartFieldKernel({ 
  value, 
  onChange, 
  placeholder, 
  confidence, 
  entityName = "Entity",
  onInlineCreate 
}) {
  const [internalState, setInternalState] = useState("IDLE"); // IDLE, FOCUS, SEARCHING, PREDICTING, NOT_FOUND, COMMITTED
  const [search, setSearch] = useState("");
  const [remoteOptions, setRemoteOptions] = useState([]);
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  
  const containerRef = useRef(null);
  const inputRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        if (internalState !== "COMMITTED" && internalState !== "IDLE") {
          // Revert to value if not committed
          setSearch(value || "");
          setInternalState(value ? "COMMITTED" : "IDLE");
        }
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [internalState, value]);

  // Sync external value when idle
  useEffect(() => {
    if ((internalState === "IDLE" || internalState === "COMMITTED") && value) {
      setSearch(value);
      setInternalState("COMMITTED");
    } else if (!value && internalState === "COMMITTED") {
      setSearch("");
      setInternalState("IDLE");
    }
  }, [value, internalState]);

  // Debounced search
  useEffect(() => {
    let isMounted = true;
    if (internalState === "SEARCHING" || internalState === "FOCUS") {
      const delay = setTimeout(async () => {
        setInternalState("SEARCHING"); // Show searching indicator theoretically
        const results = await entityRepository.searchDistinct(entityName, search);
        if (isMounted) {
          setRemoteOptions(results);
          if (results.length > 0) {
            setInternalState("PREDICTING");
          } else {
            setInternalState("NOT_FOUND");
          }
        }
      }, 300);
      return () => clearTimeout(delay);
    }
    return () => { isMounted = false; };
  }, [search, entityName, internalState]);

  const handleSelect = (val, label) => {
    onChange(val);
    setSearch(label);
    setInternalState("COMMITTED");
    // blur the input manually so it collapses into IDLE/COMMITTED visual
    inputRef.current?.blur();
  };

  const handleCreate = async (newVal) => {
    if (onInlineCreate) {
      await onInlineCreate(newVal);
      handleSelect(newVal, newVal);
    }
  };

  const handleKeyDown = (e) => {
    if (internalState === "IDLE" || internalState === "COMMITTED") {
      if (e.key !== 'Tab') {
        setInternalState("FOCUS");
      }
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (remoteOptions.length > 0) {
        setHighlightedIndex(prev => Math.min(prev + 1, remoteOptions.length - 1));
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightedIndex(prev => Math.max(prev - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (internalState === "PREDICTING" && remoteOptions[highlightedIndex]) {
        handleSelect(remoteOptions[highlightedIndex].value, remoteOptions[highlightedIndex].label);
      } else if (internalState === "NOT_FOUND" && search.trim() !== "") {
        handleCreate(search.trim());
      }
    } else if (e.key === "Escape") {
      setSearch(value || "");
      setInternalState(value ? "COMMITTED" : "IDLE");
      inputRef.current?.blur();
    } else if (e.key === "Tab") {
      // Tab accepts top prediction if we are PREDICTING
      if (internalState === "PREDICTING" && remoteOptions[0]) {
        handleSelect(remoteOptions[0].value, remoteOptions[0].label);
      }
    }
  };

  const handleInputChange = (e) => {
    setSearch(e.target.value);
    setInternalState("SEARCHING");
    setHighlightedIndex(0);
    
    // Clear out value if they start typing to override
    if (value && e.target.value !== value) {
      onChange(""); 
    }
  };

  // Confidence Renderer
  const renderConfidence = () => {
    if (!confidence && internalState !== "PREDICTING") return null;
    
    // Default confidence to 100 if we are predicting and user selected
    const score = confidence || 0;
    if (score === 0 && internalState !== "PREDICTING" && internalState !== "COMMITTED") return null;

    let color = "#10b981"; // Green (Certain)
    let ringType = "solid";
    
    if (score > 0 && score < 90) {
      color = "#f59e0b"; // Yellow (Likely/Possible)
    }
    if (score > 0 && score < 60) {
      color = "#ef4444"; // Red (Uncertain)
    }
    
    // If no score but we are COMMITTED, it's green check
    if (score === 0 && internalState === "COMMITTED") {
       color = "#10b981";
    }

    return (
      <div 
        style={{
          position: "absolute",
          right: "12px",
          top: "50%",
          transform: "translateY(-50%)",
          display: "flex",
          alignItems: "center",
          gap: "6px",
          pointerEvents: "none"
        }}
      >
        <div style={{
          width: "10px",
          height: "10px",
          borderRadius: "50%",
          border: `2px ${ringType} ${color}`,
          background: internalState === "COMMITTED" ? color : "transparent",
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}>
           {internalState === "COMMITTED" && <Check size={8} color="white" strokeWidth={4} />}
        </div>
        {score > 0 && <span style={{ fontSize: "11px", fontWeight: "600", color: "#64748b" }}>{score}%</span>}
      </div>
    );
  };

  const isDropdownOpen = internalState === "SEARCHING" || internalState === "PREDICTING" || internalState === "NOT_FOUND";

  return (
    <div className="smart-kernel-container" ref={containerRef} style={{ position: "relative", width: "100%" }}>
      <input
        ref={inputRef}
        type="text"
        className="form-input"
        value={search}
        onChange={handleInputChange}
        onFocus={() => {
          if (internalState === "IDLE" || internalState === "COMMITTED") {
             setInternalState("FOCUS");
             // trigger a search for initial predictions
             setSearch(search); 
          }
        }}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        style={{ 
          width: "100%", 
          boxSizing: "border-box", 
          paddingRight: "50px",
          background: internalState === "COMMITTED" ? "#f8fafc" : "#ffffff",
          borderColor: internalState === "NOT_FOUND" ? "#f87171" : "#e2e8f0",
          color: internalState === "COMMITTED" ? "#0f172a" : "inherit",
          fontWeight: internalState === "COMMITTED" ? "500" : "400",
          transition: "all 0.2s ease"
        }}
      />
      {renderConfidence()}

      {isDropdownOpen && (
        <div 
          className="smart-kernel-dropdown"
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            marginTop: "4px",
            background: "white",
            border: "1px solid #e2e8f0",
            borderRadius: "8px",
            boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)",
            zIndex: 100,
            maxHeight: "250px",
            overflowY: "auto",
            padding: "8px 0"
          }}
        >
          {internalState === "PREDICTING" && remoteOptions.length > 0 && (
            remoteOptions.map((item, index) => (
              <div 
                key={item.value} 
                onClick={() => handleSelect(item.value, item.label)}
                onMouseEnter={() => setHighlightedIndex(index)}
                style={{
                  padding: "8px 16px",
                  cursor: "pointer",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  background: index === highlightedIndex ? "#f1f5f9" : "transparent",
                  color: "#0f172a",
                  fontSize: "14px"
                }}
              >
                <span>{item.label}</span>
                {index === highlightedIndex && <span style={{fontSize: '11px', color: '#64748b'}}>Tab to select</span>}
              </div>
            ))
          )}

          {internalState === "NOT_FOUND" && (
            <div 
              style={{
                padding: "12px 16px",
                color: "#64748b",
                fontSize: "13px",
                display: "flex",
                flexDirection: "column",
                gap: "8px"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#ef4444" }}>
                <AlertTriangle size={14} />
                <span style={{ fontWeight: "600" }}>{entityName} not found</span>
              </div>
              
              {onInlineCreate && search.trim() !== "" && (
                <div style={{ 
                  background: "#eff6ff", 
                  padding: "8px", 
                  borderRadius: "6px", 
                  color: "#2563eb", 
                  fontWeight: "500",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center"
                }}>
                  <span>Create '{search.trim()}'</span>
                  <span style={{ fontSize: "11px", background: "white", padding: "2px 6px", borderRadius: "4px" }}>Press Enter</span>
                </div>
              )}
            </div>
          )}
          
          {internalState === "SEARCHING" && (
             <div style={{ padding: "12px 16px", color: "#94a3b8", fontSize: "13px", textAlign: "center" }}>
                Searching...
             </div>
          )}
        </div>
      )}
    </div>
  );
}

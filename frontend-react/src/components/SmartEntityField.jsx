import React, { useState, useEffect, useRef } from "react";
import { Check } from "lucide-react";
import { entityRepository } from "../platform/repositories/MockEntityRepository";

export default function SmartEntityField({ 
  value, 
  onChange, 
  placeholder, 
  confidence, 
  entityName = "Item",
  onInlineCreate 
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const containerRef = useRef(null);
  const inputRef = useRef(null);

  const [remoteOptions, setRemoteOptions] = useState([]);

  useEffect(() => {
    function handleClickOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    // Fetch remote options whenever search changes
    let isMounted = true;
    const fetchOptions = async () => {
      const results = await entityRepository.searchDistinct(entityName, search);
      if (isMounted) {
        setRemoteOptions(results);
      }
    };
    fetchOptions();
    return () => { isMounted = false; };
  }, [search, entityName]);

  useEffect(() => {
    // Sync external value
    if (!isOpen && value) {
      // Find the label for the current value from remoteOptions or fallback to value itself
      const selected = remoteOptions.find(o => o.value === value);
      if (selected) {
        setSearch(selected.label);
      } else if (search !== value) {
        setSearch(value); // fallback if options aren't loaded yet
      }
    }
  }, [value, isOpen, remoteOptions]);

  const filteredOptions = remoteOptions;

  const handleSelect = (val, label) => {
    onChange(val);
    setSearch(label);
    setIsOpen(false);
  };

  const handleKeyDown = (e) => {
    if (!isOpen && e.key !== 'Tab') {
      setIsOpen(true);
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightedIndex(prev => Math.min(prev + 1, filteredOptions.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightedIndex(prev => Math.max(prev - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (filteredOptions.length > 0 && filteredOptions[highlightedIndex]) {
        handleSelect(filteredOptions[highlightedIndex].value, filteredOptions[highlightedIndex].label);
      } else if (search.trim() !== "" && onInlineCreate) {
        // Create new
        onInlineCreate(search.trim());
        setIsOpen(false);
      }
    } else if (e.key === "Escape") {
      setIsOpen(false);
    }
  };

  const renderConfidence = () => {
    if (!confidence) return null;
    let color = "#10b981"; // Green
    if (confidence < 90) color = "#f59e0b"; // Orange
    if (confidence < 70) color = "#3b82f6"; // Blue
    
    return (
      <div 
        style={{
          position: "absolute",
          right: "12px",
          top: "50%",
          transform: "translateY(-50%)",
          display: "flex",
          alignItems: "center",
          gap: "4px",
          pointerEvents: "none"
        }}
      >
        <div style={{
          width: "8px",
          height: "8px",
          borderRadius: "50%",
          border: `2px solid ${color}`,
          background: "transparent"
        }} />
        <span style={{ fontSize: "11px", fontWeight: "600", color: "#64748b" }}>{confidence}</span>
      </div>
    );
  };

  return (
    <div className="smart-entity-field-container" ref={containerRef} style={{ position: "relative", width: "100%" }}>
      <input
        ref={inputRef}
        type="text"
        className="form-input"
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setIsOpen(true);
          setHighlightedIndex(0);
        }}
        onFocus={() => setIsOpen(true)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        style={{ width: "100%", boxSizing: "border-box", paddingRight: confidence ? "40px" : "12px" }}
      />
      {renderConfidence()}

      {isOpen && (
        <div 
          className="smart-entity-dropdown"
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
          {filteredOptions.length > 0 ? (
            filteredOptions.map((item, index) => (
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
                {value === item.value && <Check size={14} color="#2563eb" />}
              </div>
            ))
          ) : (
            <div 
              style={{
                padding: "12px 16px",
                color: "#64748b",
                fontSize: "13px",
                textAlign: "center"
              }}
            >
              <div style={{ marginBottom: "4px" }}>No {entityName} found.</div>
              {onInlineCreate && search.trim() !== "" && (
                <div style={{ color: "#2563eb", fontWeight: "500" }}>
                  Press Enter to create '{search.trim()}'
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

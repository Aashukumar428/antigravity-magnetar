import React, { useState, useEffect, useRef } from "react";
import { ChevronDown, Search, X } from "lucide-react";

export default function SmartFilterPopover({ 
  label, 
  icon,
  colorTheme = "blue",
  options, // Array of { value: string, count: number }
  selectedValues, // Array of strings
  onChange, // (newSelectedValues) => void
  onClear // () => void
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const popoverRef = useRef(null);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (popoverRef.current && !popoverRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const filteredOptions = options.filter(opt => 
    (opt.value || "-").toString().toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleSelection = (value) => {
    if (selectedValues.includes(value)) {
      onChange(selectedValues.filter(v => v !== value));
    } else {
      onChange([...selectedValues, value]);
    }
  };

  return (
    <div className="smart-filter-container" ref={popoverRef}>
      <button 
        className={`smart-filter-trigger theme-${colorTheme} ${selectedValues.length > 0 ? "active" : ""}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        {selectedValues.length > 0 && (
          <>
            <span className={`filter-count-badge theme-${colorTheme}-badge`}>{selectedValues.length}</span>
            <span 
               className="filter-clear-badge" 
               onClick={(e) => { 
                 e.stopPropagation(); 
                 onClear(); 
               }}
            >
               <X size={10} strokeWidth={3} />
            </span>
          </>
        )}
        {icon && <span className="filter-icon">{icon}</span>}
        <span className="filter-label">{label}</span>
        <ChevronDown size={14} className={`dropdown-icon ${isOpen ? 'open' : ''}`} />
      </button>

      {isOpen && (
        <div className="smart-filter-popover">
          <div className="smart-filter-search">
            <Search size={14} className="search-icon" />
            <input 
              type="text" 
              placeholder="Search..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
            />
          </div>
          
          <div className="smart-filter-options">
            {filteredOptions.length > 0 ? (
              filteredOptions.map(opt => (
                <label key={opt.value} className="smart-filter-option">
                  <div className="checkbox-wrapper">
                    <input 
                      type="checkbox" 
                      checked={selectedValues.includes(opt.value)}
                      onChange={() => toggleSelection(opt.value)}
                    />
                    <span className="custom-checkbox"></span>
                  </div>
                  <span className="option-name">{opt.value || "-"}</span>
                  <span className="option-count">{opt.count}</span>
                </label>
              ))
            ) : (
              <div className="no-options">No matches found</div>
            )}
          </div>
          
          <div className="smart-filter-footer">
            {selectedValues.length > 0 ? (
               <button className="clear-all-btn" onClick={onClear}>Clear all</button>
            ) : <div />}
            <button 
              className="done-btn" 
              onClick={() => setIsOpen(false)}
              style={{ background: '#1e293b', color: 'white', border: 'none', borderRadius: '4px', padding: '4px 12px', fontSize: '11px', fontWeight: '600', cursor: 'pointer' }}
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

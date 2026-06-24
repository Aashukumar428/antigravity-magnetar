import React, { useState, useRef, useEffect } from 'react';
import { Filter } from "lucide-react";

export default function EditFiltersPopover({ 
  availableFilters, // Array of { id, label, icon, theme }
  visibleFilters,   // Array of ids
  onChange          // (newVisibleFilters) => void
}) {
  const [isOpen, setIsOpen] = useState(false);
  const popoverRef = useRef(null);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (popoverRef.current && !popoverRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleFilter = (id) => {
    if (visibleFilters.includes(id)) {
      onChange(visibleFilters.filter(f => f !== id));
    } else {
      onChange([...visibleFilters, id]);
    }
  };

  return (
    <div className="smart-filter-container" ref={popoverRef}>
      <button 
        className={`smart-filter-trigger theme-red ${isOpen ? "active" : ""}`} 
        style={{ borderStyle: "dashed" }}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="filter-icon"><Filter size={14} /></span>
        <span className="filter-label" style={{textTransform: "none"}}>Edit Filters</span>
      </button>

      {isOpen && (
        <div className="smart-filter-popover" style={{ right: 0, left: 'auto', minWidth: '220px' }}>
          <div className="smart-filter-header">
            <span className="smart-filter-title">Manage Filters</span>
          </div>

          <div className="smart-filter-options" style={{ maxHeight: '300px' }}>
            {availableFilters.map(filter => {
              const isSelected = visibleFilters.includes(filter.id);
              return (
                <label 
                  key={filter.id} 
                  className={`smart-filter-option ${isSelected ? "selected" : ""}`}
                >
                  <div className="checkbox-wrapper">
                    <input 
                      type="checkbox" 
                      checked={isSelected}
                      onChange={() => toggleFilter(filter.id)}
                    />
                    <span className="custom-checkbox"></span>
                  </div>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flex: 1, marginLeft: '4px' }}>
                     <span style={{ display: 'flex', color: '#64748b', opacity: isSelected ? 1 : 0.6 }}>
                        {filter.icon}
                     </span>
                     <span className="option-label" style={{ fontWeight: isSelected ? 600 : 500, fontSize: '13px', color: '#1e293b' }}>
                        {filter.label}
                     </span>
                  </div>
                </label>
              );
            })}
          </div>
          
          <div style={{ padding: '8px', borderTop: '1px solid #e2e8f0', background: '#f8fafc', borderBottomLeftRadius: '8px', borderBottomRightRadius: '8px' }}>
            <button 
              onClick={() => setIsOpen(false)}
              style={{ width: '100%', background: '#1e293b', color: 'white', border: 'none', borderRadius: '6px', padding: '6px 0', fontSize: '12px', fontWeight: '600', cursor: 'pointer' }}
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

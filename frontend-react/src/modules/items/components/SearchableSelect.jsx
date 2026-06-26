import React, { useState, useEffect, useRef } from "react";
import { ChevronDown, Search, Check } from "lucide-react";

// --- SEARCHABLE SELECT COMPONENT ---
export default function SearchableSelect({ value, onChange, options, placeholder }) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const containerRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (val) => {
    onChange(val);
    setIsOpen(false);
    setSearch("");
  };

  const filteredOptions = options.map(group => ({
    ...group,
    items: group.items.filter(item => item.label.toLowerCase().includes(search.toLowerCase()))
  })).filter(group => group.items.length > 0);

  const selectedLabel = options.flatMap(g => g.items).find(i => i.value === value)?.label;

  return (
    <div className="searchable-select-container" ref={containerRef}>
      <div 
        className="form-input searchable-select-trigger" 
        style={{ padding: 'var(--space-sm) var(--space-md)', boxSizing: 'border-box' }}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span style={{ color: selectedLabel ? 'var(--color-text-primary)' : 'var(--color-text-secondary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {selectedLabel || placeholder}
        </span>
        <ChevronDown size={16} color="var(--color-text-secondary)" />
      </div>
      
      {isOpen && (
        <div className="searchable-select-dropdown">
          <div className="searchable-select-search">
            <Search size={14} className="searchable-select-icon" />
            <input 
              type="text" 
              placeholder="Search..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              autoFocus
            />
          </div>
          {filteredOptions.length > 0 ? filteredOptions.map((group, i) => (
            <div key={i}>
              <div className="searchable-select-group">{group.group}</div>
              {group.items.map(item => (
                <div 
                  key={item.value} 
                  className={`searchable-select-option ${value === item.value ? 'selected' : ''}`}
                  onClick={() => handleSelect(item.value)}
                >
                  <span>{item.label}</span>
                  {value === item.value && <Check size={14} />}
                </div>
              ))}
            </div>
          )) : (
            <div style={{ padding: 'var(--space-md)', textAlign: 'center', color: 'var(--color-text-secondary)', fontSize: 'var(--text-sm)' }}>
              No results found
            </div>
          )}
        </div>
      )}
    </div>
  );
}

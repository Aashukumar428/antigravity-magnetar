import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';

export default function SmartDropdown({ label, options, value, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (opt) => {
    onChange(opt.value);
    setIsOpen(false);
  };

  const getRingClass = (c) => {
    if (c >= 0.95) return '#22c55e'; // certain
    if (c >= 0.80) return '#84cc16'; // likely
    if (c >= 0.60) return '#eab308'; // possible
    if (c >= 0.40) return '#f97316'; // uncertain
    return '#ef4444'; // guess
  };

  // options is array of { value, confidence, source }
  const relevantOptions = options?.filter(o => o.confidence > 0.5) || [];
  const displayOptions = showAll ? options : (relevantOptions.length > 0 ? relevantOptions : options);
  
  // Find current selection to show in the bar
  const selectedOpt = options?.find(o => o.value === value);

  return (
    <div ref={containerRef} style={{ position: 'relative', width: '100%', marginBottom: '16px' }}>
      <label style={{ display: 'block', fontSize: '13px', color: '#64748b', marginBottom: '6px', fontWeight: '500' }}>
        {label}
      </label>
      
      <div 
        onClick={() => setIsOpen(!isOpen)}
        style={{
          padding: '10px 14px',
          border: '1px solid #cbd5e1',
          borderRadius: '8px',
          background: 'white',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          cursor: 'pointer'
        }}
      >
        {selectedOpt ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
             <span style={{ 
               width: '10px', height: '10px', borderRadius: '50%', 
               border: `2px solid ${getRingClass(selectedOpt.confidence)}`,
               background: selectedOpt.confidence >= 0.95 ? getRingClass(selectedOpt.confidence) : 'transparent'
             }} />
             <span style={{ fontSize: '14px', color: '#0f172a', fontWeight: '500' }}>{selectedOpt.value}</span>
             <span style={{ fontSize: '12px', color: '#94a3b8' }}>({Math.round(selectedOpt.confidence * 100)}%)</span>
          </div>
        ) : (
          <span style={{ color: '#94a3b8', fontSize: '14px' }}>Select {label}...</span>
        )}
        <ChevronDown size={16} color="#64748b" />
      </div>

      {isOpen && options?.length > 0 && (
        <div style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          marginTop: '4px',
          background: 'white',
          border: '1px solid #e2e8f0',
          borderRadius: '8px',
          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
          zIndex: 50,
          maxHeight: '240px',
          overflowY: 'auto'
        }}>
          {/* Header Toggle */}
          <div style={{ padding: '8px 12px', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'flex-end' }}>
            <button 
              onClick={(e) => { e.stopPropagation(); setShowAll(!showAll); }}
              style={{ background: 'transparent', border: 'none', color: '#3b82f6', fontSize: '12px', cursor: 'pointer', fontWeight: '500' }}
            >
              {showAll ? 'Show Relevant Only' : 'Show All Options'}
            </button>
          </div>
          
          {displayOptions.map((opt, i) => (
            <div 
              key={i}
              onClick={() => handleSelect(opt)}
              style={{
                padding: '10px 12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer',
                background: value === opt.value ? '#f0fdf4' : 'white',
                borderBottom: i === displayOptions.length - 1 ? 'none' : '1px solid #f1f5f9'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ 
                  width: '10px', height: '10px', borderRadius: '50%', 
                  border: `2px solid ${getRingClass(opt.confidence)}`,
                  background: opt.confidence >= 0.95 ? getRingClass(opt.confidence) : 'transparent'
                }} />
                <span style={{ fontSize: '14px', color: '#0f172a' }}>{opt.value}</span>
              </div>
              <span style={{ fontSize: '12px', color: '#94a3b8' }}>{Math.round(opt.confidence * 100)}%</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

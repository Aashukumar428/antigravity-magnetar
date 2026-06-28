// frontend-react/src/modules/items/components/EnhancedItemNameInput.jsx

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Search, X, Plus, ArrowRight, AlertTriangle, Check } from 'lucide-react';

export default function EnhancedItemNameInput({ 
  value, 
  onChange, 
  predictions, 
  onAddQty, 
  onSelectItem,
  isService,
  onEnterNext,
  innerRef
}) {
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [focusedZone, setFocusedZone] = useState('input'); // 'input', 'dropdown', 'addQty'
  const [qtyInput, setQtyInput] = useState('1');
  const [selectedItemForQty, setSelectedItemForQty] = useState(null);
  
  const internalInputRef = useRef(null);
  const inputRef = innerRef || internalInputRef;
  const dropdownRef = useRef(null);
  const qtyInputRef = useRef(null);
  
  // Get all matches
  const matches = [
    ...(predictions?.analysis?.exactMatches || []),
    ...(predictions?.analysis?.highMatches || [])
  ];
  
  // Reset selection when predictions change
  useEffect(() => {
    setSelectedIndex(0);
    setSelectedItemForQty(null);
    setQtyInput('1');
  }, [predictions]);
  
  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowDropdown(false);
        setFocusedZone('input');
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  
  // Handle keyboard navigation
  const handleKeyDown = useCallback((e) => {
    // Custom Capitalization Logic for input zone
    if (focusedZone === 'input' && e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const input = e.target;
      const start = input.selectionStart;
      const end = input.selectionEnd;
      
      // Check if we are at the beginning of the string OR immediately following a space
      const isFirstLetter = start === 0 || value.charAt(start - 1) === ' ';
      
      if (isFirstLetter && /[a-zA-Z]/.test(e.key)) {
        e.preventDefault();
        
        // Default (no shift) -> Capital; Shift pressed -> small
        const charToInsert = e.shiftKey ? e.key.toLowerCase() : e.key.toUpperCase();
        
        const newValue = value.substring(0, start) + charToInsert + value.substring(end);
        onChange(newValue);
        
        // Restore cursor position after React updates state
        setTimeout(() => {
          if (inputRef.current) {
            inputRef.current.setSelectionRange(start + 1, start + 1);
          }
        }, 0);
        return;
      }
    }

    // Handle Enter key for input even if dropdown is closed
    if (e.key === 'Enter' && focusedZone === 'input') {
      e.preventDefault();
      setShowDropdown(false);
      
      // Check if exact match exists
      const exactMatch = predictions?.analysis?.exactMatches?.[0];
      if (exactMatch && exactMatch.item.item_name.toLowerCase() === value.toLowerCase().trim()) {
        const confirmEdit = window.confirm(`Item "${exactMatch.item.item_name}" already exists!! Do you want to edit it, or add qty? \n\n(Click OK to Edit, Cancel to skip)`);
        if (confirmEdit) {
          console.log("Edit placeholder clicked");
        }
      } else {
        // Treat as new item, jump to next field
        if (onEnterNext) onEnterNext();
      }
      return;
    }

    // Only handle dropdown navigation if dropdown is visible
    if (!showDropdown || matches.length === 0) return;
    
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        if (focusedZone === 'input') {
          // Move from input to first dropdown item
          setFocusedZone('dropdown');
          setSelectedIndex(0);
        } else if (focusedZone === 'dropdown') {
          // Move to next dropdown item
          setSelectedIndex(prev => Math.min(prev + 1, matches.length - 1));
        }
        break;
        
      case 'ArrowUp':
        e.preventDefault();
        if (focusedZone === 'dropdown' && selectedIndex === 0) {
          // Move back to input
          setFocusedZone('input');
        } else if (focusedZone === 'dropdown') {
          // Move to previous dropdown item
          setSelectedIndex(prev => Math.max(prev - 1, 0));
        }
        break;
        
      case 'Tab':
        if (focusedZone === 'input') {
          // Move to dropdown
          e.preventDefault();
          setFocusedZone('dropdown');
          setSelectedIndex(0);
        } else if (focusedZone === 'dropdown') {
          // Move to Add Qty button
          e.preventDefault();
          setFocusedZone('addQty');
          setSelectedItemForQty(matches[selectedIndex].item);
          setTimeout(() => qtyInputRef.current?.focus(), 50);
        } else if (focusedZone === 'addQty') {
          // Move to next field (let default Tab behavior happen)
          setFocusedZone('input');
        }
        break;
        
      case 'Enter':
        if (focusedZone === 'dropdown') {
          // Select the item
          e.preventDefault();
          const selectedItem = matches[selectedIndex].item;
          onSelectItem?.(selectedItem);
          setShowDropdown(false);
          setFocusedZone('input');
        } else if (focusedZone === 'addQty') {
          // Add quantity to selected item
          e.preventDefault();
          const qty = parseInt(qtyInput) || 1;
          onAddQty?.(selectedItemForQty.item_id, qty);
          setShowDropdown(false);
          setFocusedZone('input');
        }
        break;
        
      case 'Escape':
        setShowDropdown(false);
        setFocusedZone('input');
        break;
    }
  }, [showDropdown, matches, selectedIndex, focusedZone, selectedItemForQty, qtyInput, onAddQty, onSelectItem]);
  
  // Show dropdown when input is focused and has matches
  const handleFocus = () => {
    if (value.length >= 2 && matches.length > 0) {
      setShowDropdown(true);
      setFocusedZone('input');
    }
  };
  
  // Handle input change
  const handleChange = (e) => {
    onChange(e.target.value);
    if (e.target.value.length >= 2) {
      setShowDropdown(true);
      setFocusedZone('input');
    } else {
      setShowDropdown(false);
    }
  };
  
  return (
    <div style={{ position: 'relative' }} ref={dropdownRef}>
      <label style={{ 
        display: 'block', 
        fontSize: '11px', 
        color: '#64748b', 
        marginBottom: '4px', 
        fontWeight: 600,
        textTransform: 'uppercase',
        letterSpacing: '0.5px'
      }}>
        What are you adding today?
      </label>
      
      <div style={{ position: 'relative' }}>
        <input
          ref={inputRef}
          type="text"
          placeholder={isService ? "e.g. Website Design & Development" : "e.g. Dell Latitude 5450 Laptop"}
          value={value}
          onChange={handleChange}
          onFocus={handleFocus}
          onKeyDown={handleKeyDown}
          style={{
            width: '100%',
            fontSize: '15px',
            padding: '10px 36px 10px 12px',
            borderRadius: '10px',
            border: focusedZone === 'input' && showDropdown 
              ? '2px solid #2563eb' 
              : '1px solid #e2e8f0',
            outline: 'none',
            boxShadow: focusedZone === 'input' && showDropdown 
              ? '0 0 0 3px rgba(37, 99, 235, 0.1)' 
              : 'none',
            transition: 'all 0.2s',
            background: 'white'
          }}
          autoComplete="off"
        />
        
        {value.length === 0 && (
          <Search 
            size={18}
            style={{
              position: 'absolute',
              right: '14px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: '#94a3b8',
              pointerEvents: 'none',
              transition: 'color 0.2s'
            }}
          />
        )}
        
        {value.length > 0 && (
          <button
            onClick={() => {
              onChange('');
              setShowDropdown(false);
              inputRef.current?.focus();
            }}
            style={{
              position: 'absolute',
              right: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'none',
              border: 'none',
              color: '#94a3b8',
              cursor: 'pointer',
              padding: '4px'
            }}
          >
            <X size={16} />
          </button>
        )}
      </div>
      
      {/* Dropdown */}
      {showDropdown && matches.length > 0 && (
        <div style={{
          position: 'absolute',
          top: '100%',
          left: '0',
          right: '0',
          marginTop: '4px',
          background: 'white',
          border: '1px solid #e2e8f0',
          borderRadius: '12px',
          boxShadow: '0 12px 28px rgba(0, 0, 0, 0.12)',
          zIndex: 100,
          maxHeight: '300px',
          overflowY: 'auto',
          animation: 'dropdownFadeIn 0.15s ease'
        }}>
          {/* Exact Match Section */}
          {predictions?.analysis?.exactMatches?.length > 0 && (
            <div style={{ 
              padding: '8px 12px', 
              background: '#f0fdf4', 
              borderBottom: '1px solid #bbf7d0',
              fontSize: '11px', 
              fontWeight: 600, 
              color: '#166534',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}>
              <Check size={12} /> Exact Match Found
            </div>
          )}
          
          {/* Match Items */}
          {matches.map((m, i) => {
            const isExact = m.confidence >= 1.0;
            const isSelected = focusedZone === 'dropdown' && selectedIndex === i;
            const isQtySelected = focusedZone === 'addQty' && selectedItemForQty?.item_id === m.item.item_id;
            
            return (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '8px 10px',
                  cursor: 'pointer',
                  background: isSelected ? '#f0f7ff' : isQtySelected ? '#f0f7ff' : 'transparent',
                  borderBottom: '1px solid #f1f5f9',
                  transition: 'background 0.15s'
                }}
                onClick={() => {
                  onSelectItem?.(m.item);
                  setShowDropdown(false);
                }}
                onMouseEnter={() => {
                  if (focusedZone !== 'addQty') {
                    setFocusedZone('dropdown');
                    setSelectedIndex(i);
                  }
                }}
              >
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ 
                    fontSize: '13px', 
                    fontWeight: 600, 
                    color: '#0f172a',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    wordBreak: 'break-word',
                    lineHeight: '1.4'
                  }}>
                    {m.item.item_name}
                  </div>
                  <div style={{ 
                    fontSize: '11px', 
                    color: '#64748b',
                    marginTop: '2px',
                    display: 'flex',
                    gap: '8px'
                  }}>
                    {m.item.category_name && <span>{m.item.category_name}</span>}
                    {m.item.brand_name && m.item.brand_name !== '-' && <span>{m.item.brand_name}</span>}
                  </div>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
                  {/* Confidence Indicator */}
                  <div style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: isExact ? '#22c55e' : m.confidence >= 0.8 ? '#84cc16' : '#eab308'
                  }} />
                  
                  <span style={{ 
                    fontSize: '11px', 
                    fontWeight: 600, 
                    color: isExact ? '#16a34a' : m.confidence >= 0.8 ? '#65a30d' : '#ca8a04',
                    minWidth: '32px',
                    textAlign: 'right'
                  }}>
                    {Math.round(m.confidence * 100)}%
                  </span>
                  
                  {/* Add Qty Button (only for items, not services) */}
                  {!isService && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      {isQtySelected ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <input
                            ref={qtyInputRef === null ? (el) => { qtyInputRef.current = el; } : null}
                            type="number"
                            min="1"
                            value={qtyInput}
                            onChange={(e) => setQtyInput(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                e.preventDefault();
                                const qty = parseInt(qtyInput) || 1;
                                onAddQty?.(m.item.item_id, qty);
                                setShowDropdown(false);
                              } else if (e.key === 'Escape') {
                                setFocusedZone('dropdown');
                              }
                            }}
                            style={{
                              width: '50px',
                              padding: '4px 6px',
                              border: '1px solid #2563eb',
                              borderRadius: '4px',
                              fontSize: '12px',
                              textAlign: 'center',
                              outline: 'none'
                            }}
                            autoFocus
                          />
                          <span style={{ fontSize: '11px', color: '#64748b' }}>units</span>
                        </div>
                      ) : (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setFocusedZone('addQty');
                            setSelectedItemForQty(m.item);
                            setSelectedIndex(i);
                            setTimeout(() => qtyInputRef.current?.focus(), 50);
                          }}
                          style={{
                            padding: '4px 10px',
                            background: '#2563eb',
                            color: 'white',
                            border: 'none',
                            borderRadius: '6px',
                            fontSize: '11px',
                            fontWeight: 600,
                            cursor: 'pointer',
                            whiteSpace: 'nowrap',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px'
                          }}
                          title="Add quantity to existing item (Tab to select, Enter to confirm)"
                        >
                          <Plus size={12} /> Add Qty
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
          
          {/* New Item Option */}
          <div style={{
            padding: '8px 10px',
            background: '#f8fafc',
            borderBottom: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            cursor: 'pointer',
            borderRadius: '0 0 12px 12px'
          }}>
            <Plus size={14} style={{ color: '#2563eb' }} />
            <span style={{ 
              fontSize: '13px', 
              color: '#2563eb',
              fontWeight: 500,
              flex: 1,
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              wordBreak: 'break-word',
              lineHeight: '1.4'
            }}>
              Create "{value}" as new item
            </span>
            <span style={{ 
              fontSize: '10px', 
              color: '#94a3b8',
              marginLeft: 'auto'
            }}>
              Press Enter from input
            </span>
          </div>
        </div>
      )}
      
      <style jsx>{`
        @keyframes dropdownFadeIn {
          from { opacity: 0; transform: translateY(-5px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

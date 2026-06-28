// frontend-react/src/modules/items/components/CategoryDropdown.jsx

import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, Link, Grid, Lightbulb } from 'lucide-react';

const ConfidenceRing = ({ confidence, size = 18 }) => {
  const getColor = (c) => {
    if (c >= 0.95) return '#22c55e';
    if (c >= 0.80) return '#84cc16';
    if (c >= 0.60) return '#eab308';
    if (c >= 0.40) return '#f97316';
    return '#ef4444';
  };
  
  const color = getColor(confidence);
  
  return (
    <div style={{ 
      width: size, 
      height: size, 
      borderRadius: '50%', 
      border: `2px solid ${color}`,
      background: 'transparent',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    }} />
  );
};

export default function CategoryDropdown({ categories, value, onChange, label = 'Category', placeholder = "Select...", onEnterNext, innerRef, itemName }) {
  const [isOpen, setIsOpen] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [inputValue, setInputValue] = useState(value || '');
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const [showAiOnly, setShowAiOnly] = useState(false);
  const dropdownRef = useRef(null);
  const listRef = useRef(null);
  const inputRef = innerRef || useRef(null);
  
  // Reset highlighted index when items change or dropdown closes
  useEffect(() => {
    setHighlightedIndex(-1);
  }, [inputValue, isOpen, showAll]);
  
  // Auto-scroll to highlighted item
  useEffect(() => {
    if (isOpen && highlightedIndex >= 0 && listRef.current) {
      const activeItem = listRef.current.children[highlightedIndex];
      if (activeItem) {
        activeItem.scrollIntoView({ block: 'nearest' });
      }
    }
  }, [highlightedIndex, isOpen]);
  
  // Sync internal input value with external value prop
  useEffect(() => {
    setInputValue(value || '');
  }, [value]);
  
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
        // On blur without selection, snap back to the actual value
        setInputValue(value || '');
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [value]);
  
  const relevantCategories = (categories || []).filter(c => !c.isNewSuggestion && c.confidence !== undefined && c.confidence >= 0.1);
  const isRelevantEmpty = relevantCategories.length === 0;
  
  // If no relevant categories exist, default to showing all.
  const effectiveShowAll = showAll || isRelevantEmpty;

  const filteredCategories = (categories || []).filter(c => {
    if (showAiOnly) return c.isNewSuggestion;
    if (c.isNewSuggestion) return isRelevantEmpty && !showAll;
    if (effectiveShowAll) return true;
    return c.confidence !== undefined && c.confidence >= 0.1;
  }).filter(c => 
    showAiOnly || !effectiveShowAll || !inputValue || c.value.toLowerCase().includes(inputValue.toLowerCase())
  );
  
  const calculateDynamicConfidence = (text, itemContext) => {
    if (!text || !itemContext) return undefined;
    const itemLower = itemContext.toLowerCase();
    const textLower = text.toLowerCase();
    if (itemLower.includes(textLower)) {
       return Math.min(0.7 + (textLower.length / itemLower.length) * 0.2, 0.95);
    }
    const textWords = textLower.split(' ').filter(Boolean);
    if (textWords.length === 0) return undefined;
    let matchCount = 0;
    textWords.forEach(w => {
      if (itemLower.includes(w)) matchCount++;
    });
    if (matchCount > 0) {
      return Math.min(0.4 + (matchCount / textWords.length) * 0.3, 0.7);
    }
    return 0.1;
  };

  const matchedCategory = categories?.find(c => c.value.toLowerCase() === (inputValue || '').toLowerCase().trim());
  const displayConfidence = matchedCategory ? matchedCategory.confidence : (inputValue ? calculateDynamicConfidence(inputValue, itemName) : undefined);
  
  const handleSelect = (val) => {
    onChange(val);
    setInputValue(val);
    setIsOpen(false);
    if (onEnterNext) {
      setTimeout(() => onEnterNext(), 50);
    }
  };

  const handleKeyDown = (e) => {
    // Toggle AI suggestions with Cmd+I or Ctrl+I
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'i') {
      e.preventDefault();
      setShowAiOnly(prev => !prev);
      if (!isOpen) setIsOpen(true);
      return;
    }

    // Custom Capitalization Logic
    if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const input = e.target;
      const start = input.selectionStart;
      const end = input.selectionEnd;
      
      const isFirstLetter = start === 0 || inputValue.charAt(start - 1) === ' ';
      
      if (isFirstLetter && /[a-zA-Z]/.test(e.key)) {
        e.preventDefault();
        
        // Default (no shift) -> Capital; Shift pressed -> small
        const charToInsert = e.shiftKey ? e.key.toLowerCase() : e.key.toUpperCase();
        
        const newValue = inputValue.substring(0, start) + charToInsert + inputValue.substring(end);
        setInputValue(newValue);
        if (!isOpen) setIsOpen(true);
        
        // Restore cursor position after React updates state
        setTimeout(() => {
          if (inputRef.current) {
            inputRef.current.setSelectionRange(start + 1, start + 1);
          }
        }, 0);
        return;
      }
    }

    if (e.key === 'Enter') {
      e.preventDefault();
      
      // If dropdown is open and there are options, select the first match, or create new
      if (isOpen && inputValue) {
        if (highlightedIndex >= 0 && highlightedIndex < filteredCategories.length) {
          handleSelect(filteredCategories[highlightedIndex].value);
        } else if (filteredCategories.length > 0) {
          // exact match or first match
          const exactMatch = filteredCategories.find(c => c.value.toLowerCase() === inputValue.toLowerCase());
          if (exactMatch) {
            handleSelect(exactMatch.value);
          } else {
            handleSelect(filteredCategories[0].value);
          }
        } else {
          // Create new
          handleSelect(inputValue);
        }
      } else {
        // Just trigger next if it's already closed/selected
        if (onEnterNext) onEnterNext();
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
      } else {
        setHighlightedIndex(prev => (prev < filteredCategories.length - 1 ? prev + 1 : prev));
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (isOpen) {
        setHighlightedIndex(prev => (prev > 0 ? prev - 1 : 0));
      }
    }
  };
  
  const handleBlur = (e) => {
    if (dropdownRef.current && !dropdownRef.current.contains(e.relatedTarget)) {
      setIsOpen(false);
      setInputValue(value || '');
    }
  };

  return (
    <div 
      ref={dropdownRef} 
      style={{ position: 'relative', flex: 1, minWidth: 0 }}
      onBlur={handleBlur}
    >
      <label style={{ 
        display: 'block', 
        fontSize: '11px', 
        color: '#64748b', 
        marginBottom: '4px', 
        fontWeight: 600,
        textTransform: 'uppercase',
        letterSpacing: '0.5px'
      }}>
        {label}
      </label>
      
      <div 
        onClick={() => inputRef.current?.focus()}
        style={{ 
          position: 'relative', 
          display: 'flex', 
          alignItems: 'center',
          width: '100%',
          boxSizing: 'border-box',
          padding: '6px 32px 6px 12px', // space for chevron
          border: '1px solid #e2e8f0',
          borderRadius: '10px',
          background: 'white',
          boxShadow: isOpen ? '0 0 0 2px rgba(37,99,235,0.1)' : 'none',
          borderColor: isOpen ? '#3b82f6' : '#e2e8f0',
          transition: 'all 0.2s',
          cursor: 'text',
          minHeight: '36px'
        }}
      >
        {displayConfidence !== undefined && (
          <div style={{ marginRight: '8px', display: 'flex', alignItems: 'center' }}>
            <ConfidenceRing confidence={displayConfidence} size={12} />
          </div>
        )}
        <input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={(e) => {
            setInputValue(e.target.value);
            if (!isOpen) setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          style={{
            flex: 1,
            minWidth: 0,
            border: 'none',
            background: 'transparent',
            outline: 'none',
            fontSize: '13px',
            color: '#0f172a',
            fontWeight: 500,
            padding: 0
          }}
          autoComplete="off"
        />
        {displayConfidence !== undefined && (
          <div style={{ marginLeft: '6px', fontSize: '11px', color: '#94a3b8' }}>
            ({Math.round(displayConfidence * 100)}%)
          </div>
        )}
        
        <div style={{ position: 'absolute', right: '12px', pointerEvents: 'none', display: 'flex', alignItems: 'center' }}>
          <ChevronDown size={14} color="#64748b" style={{ transition: 'transform 0.2s', transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }} />
        </div>
      </div>
      
      {isOpen && (
        <div 
          onMouseDown={(e) => e.preventDefault()}
          style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          marginTop: '4px',
          background: 'white',
          border: '1px solid #e2e8f0',
          borderRadius: '10px',
          boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
          zIndex: 50,
          maxHeight: '200px',
          overflowY: 'auto',
          overflowX: 'hidden',
          display: 'flex',
          flexDirection: 'column'
        }}>
          <div style={{ padding: '4px 8px', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div 
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); setShowAiOnly(!showAiOnly); }}
              style={{ display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer', color: showAiOnly ? '#eab308' : '#94a3b8', fontSize: '11px', fontWeight: 600, padding: '4px 8px', borderRadius: '4px', background: showAiOnly ? '#fefce8' : 'transparent' }}
              title="Show AI Suggestions"
            >
              <Lightbulb size={14} />
            </div>
            
            {!isRelevantEmpty && categories?.length > 0 && (
              <button
                onClick={(e) => { 
                  e.preventDefault(); 
                  e.stopPropagation(); 
                  const nextShowAll = !effectiveShowAll;
                  setShowAll(nextShowAll); 
                  if (nextShowAll) {
                    setInputValue(''); // Clear field so user sees the full dropdown
                  }
                  setShowAiOnly(false); // Reset AI view when toggling standard views
                  inputRef.current?.focus(); 
                }}
                title={effectiveShowAll ? 'Show Relevant Only' : 'Show All Options'}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#2563eb',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  fontSize: '11px',
                  fontWeight: 500,
                  padding: '4px 8px',
                  borderRadius: '4px'
                }}
              >
                {effectiveShowAll ? <><Link size={12}/> Show Relevant</> : <><Grid size={12}/> Show All</>}
              </button>
            )}
          </div>
          
          <div ref={listRef} style={{ overflowY: 'auto', flex: 1, padding: '4px 0' }}>
            {filteredCategories.length === 0 ? (
              <div 
                style={{ padding: '8px 12px', textAlign: 'center', color: '#2563eb', fontSize: '13px', cursor: 'pointer', fontWeight: 500 }}
                onClick={() => handleSelect(inputValue)}
              >
                + Add "{inputValue}"
              </div>
            ) : (
              filteredCategories.map((cat, i) => {
                const isSelected = inputValue === cat.value;
                const isHighlighted = i === highlightedIndex;
                const bg = isHighlighted ? '#f1f5f9' : (isSelected ? '#f0f7ff' : 'transparent');
                
                const showNewSuggestionsHeader = cat.isNewSuggestion && (i === 0 || !filteredCategories[i - 1].isNewSuggestion);
                
                return (
                  <React.Fragment key={i}>
                  {showNewSuggestionsHeader && (
                    <div style={{ padding: '6px 12px', fontSize: '10px', fontWeight: 600, color: '#8b5cf6', background: '#f5f3ff', borderBottom: '1px solid #ede9fe', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                      ✨ AI New Suggestions
                    </div>
                  )}
                  <div
                    onClick={() => handleSelect(cat.value)}
                    style={{
                      padding: '8px 12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      cursor: 'pointer',
                      background: bg,
                      borderBottom: '1px solid #f8fafc',
                      fontSize: '13px',
                      overflow: 'hidden'
                    }}
                    onMouseOver={() => setHighlightedIndex(i)}
                    onMouseOut={() => setHighlightedIndex(-1)}
                  >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', overflow: 'hidden', flex: 1, paddingRight: '8px' }}>
                    {cat.confidence !== undefined && <ConfidenceRing confidence={cat.confidence} size={10} />}
                    <span style={{ color: '#0f172a', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{cat.value}</span>
                  </div>
                  {cat.confidence !== undefined && <span style={{ fontSize: '11px', color: '#94a3b8', flexShrink: 0 }}>{Math.round(cat.confidence * 100)}%</span>}
                </div>
                </React.Fragment>
              );
            })
            )}
          </div>
        </div>
      )}
    </div>
  );
}

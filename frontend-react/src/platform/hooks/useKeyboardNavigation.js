import { useRef, useState, useCallback, useEffect } from 'react';

export function useKeyboardNavigation(items, onAccept, onComplete) {
  // Find first uncertain index
  const firstReviewIndex = items?.findIndex(item => item.confidence < 0.95) ?? -1;
  const [focusedIndex, setFocusedIndex] = useState(firstReviewIndex);
  const itemRefs = useRef([]);

  // Reset focus when items change
  useEffect(() => {
    const idx = items?.findIndex(item => item.confidence < 0.95) ?? -1;
    setFocusedIndex(idx);
  }, [items]);

  const handleKeyDown = useCallback((e) => {
    if (!items || items.length === 0) return;

    if (e.key === 'Tab') {
      e.preventDefault();
      const nextUncertain = items.findIndex((item, i) => 
        i > focusedIndex && item.confidence < 0.95
      );
      if (nextUncertain !== -1) {
        setFocusedIndex(nextUncertain);
        itemRefs.current[nextUncertain]?.focus();
      } else {
        setFocusedIndex(-1);
        onComplete?.();
      }
    }
    
    if (e.key === 'Enter' && focusedIndex >= 0) {
      e.preventDefault();
      onAccept(items[focusedIndex]);
      
      // Auto move to next after accept
      const nextUncertain = items.findIndex((item, i) => 
        i > focusedIndex && item.confidence < 0.95
      );
      if (nextUncertain !== -1) {
        setFocusedIndex(nextUncertain);
        itemRefs.current[nextUncertain]?.focus();
      } else {
        setFocusedIndex(-1);
        onComplete?.();
      }
    }
    
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const nextUncertain = items.findIndex((item, i) => 
        i > focusedIndex && item.confidence < 0.95
      );
      if (nextUncertain !== -1) {
        setFocusedIndex(nextUncertain);
        itemRefs.current[nextUncertain]?.focus();
      }
    }
    
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      // Find previous uncertain
      let prevUncertain = -1;
      for (let i = focusedIndex - 1; i >= 0; i--) {
        if (items[i].confidence < 0.95) {
          prevUncertain = i;
          break;
        }
      }
      if (prevUncertain !== -1) {
        setFocusedIndex(prevUncertain);
        itemRefs.current[prevUncertain]?.focus();
      }
    }
  }, [focusedIndex, items, onAccept, onComplete]);

  return { focusedIndex, itemRefs, handleKeyDown, setFocusedIndex };
}

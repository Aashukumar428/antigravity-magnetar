// frontend-react/src/modules/items/components/ItemCreateFlow.jsx

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { predictionRepository } from '../../../platform/repositories/MockPredictionRepository';
import { Package, Settings, Zap, Check, X, Sparkles, ChevronDown, ChevronRight, Briefcase, Plus, ToggleRight, ToggleLeft } from 'lucide-react';
import StepProgressBar from './StepProgressBar';
import EnhancedItemNameInput from './EnhancedItemNameInput';
import CategoryDropdown from './CategoryDropdown';
import { mockItems } from '../../../data/mockItems';

// Define the steps for the progress bar
const FORM_STEPS = [
  {
    label: 'Identity',
    fields: ['name', 'category', 'brand']
  },
  {
    label: 'Pricing & Tax',
    fields: ['sellingPrice', 'mrp', 'costPrice', 'sku', 'hsn', 'gst']
  },
  {
    label: 'Media & Desc',
    fields: ['photos', 'description']
  },
  {
    label: 'System Logic',
    fields: ['hierarchySystem', 'inventorySystem']
  }
];

export default function ItemCreateFlow({ onSave, onClose, onNameChange }) {
  const [entryMode, setEntryMode] = useState('item');
  const [hasStarted, setHasStarted] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [isSelectedItemMode, setIsSelectedItemMode] = useState(false);
  
  // Refs for keyboard flow
  const nameRef = useRef(null);
  const categoryRef = useRef(null);
  const brandRef = useRef(null);
  const sellingPriceRef = useRef(null);
  const mrpRef = useRef(null);
  const costPriceRef = useRef(null);
  const quickSaveRef = useRef(null);
  
  // Advanced Area Toggle
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [enableVariants, setEnableVariants] = useState(false);
  const [enableDynamicSpecs, setEnableDynamicSpecs] = useState(false);
  const [enableShipping, setEnableShipping] = useState(false);
  const [enableSeo, setEnableSeo] = useState(false);
  
  // Form fields
  const [name, setName] = useState('');
  useEffect(() => {
    if (onNameChange) {
      onNameChange(name);
    }
  }, [name, onNameChange]);
  const [sellingPrice, setSellingPrice] = useState('');
  const [costPrice, setCostPrice] = useState('');
  const [mrp, setMrp] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [isCategoryManual, setIsCategoryManual] = useState(false);
  const [selectedBrand, setSelectedBrand] = useState('');
  const [isBrandManual, setIsBrandManual] = useState(false);
  const [sku, setSku] = useState('');
  const [hsn, setHsn] = useState('');
  const [gst, setGst] = useState('');
  
  // Media & Desc
  const [photos, setPhotos] = useState(false); // mock boolean for now
  const [description, setDescription] = useState('');
  
  // System toggles
  const [hierarchySystem, setHierarchySystem] = useState(true);
  const [inventorySystem, setInventorySystem] = useState(true);
  
  // Advanced features state
  const [hsnAutoSuggestion, setHsnAutoSuggestion] = useState(false);
  const [skuAutoSuggestion, setSkuAutoSuggestion] = useState(true);
  
  // Predictions and UI state
  const [predictions, setPredictions] = useState(null);
  const [saveResultData, setSaveResultData] = useState(null);
  const [notification, setNotification] = useState(null);
  
  // Keyboard Shortcuts & Auto-focus
  useEffect(() => {
    // Auto focus name on mount (only when opening initially, name is empty)
    if (nameRef.current && !name) {
      nameRef.current.focus();
    }
    
    const handleGlobalKeyDown = (e) => {
      // Cmd + S or Ctrl + S to toggle form mode
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') {
        // Only toggle if the form is completely empty (using name as the proxy)
        if (name.trim() === '') {
          e.preventDefault();
          setEntryMode(prev => prev === 'item' ? 'service' : 'item');
          if (nameRef.current) nameRef.current.focus();
        }
        // If name is NOT empty, we let default behavior happen (or they can use it for Save later)
      }
    };
    
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [name]);
  
  // Lock toggle once user starts typing
  useEffect(() => {
    if (name.length > 0) setHasStarted(true);
  }, [name]);
  
  const showNotification = (msg, type = 'success') => {
    setNotification({ msg, type });
    setTimeout(() => {
      setNotification(null);
    }, 4000);
  };
  
  // Calculate field completion for progress bar
  const fieldCompletion = useMemo(() => ({
    name: name.length > 0,
    category: selectedCategory.length > 0,
    brand: selectedBrand.length > 0,
    sellingPrice: sellingPrice.length > 0,
    mrp: mrp.length > 0,
    costPrice: costPrice.length > 0,
    sku: sku.length > 0,
    hsn: hsn.length > 0,
    gst: gst.length > 0,
    photos: photos,
    description: description.length > 0,
    hierarchySystem: true,
    inventorySystem: true
  }), [name, selectedCategory, selectedBrand, sellingPrice, costPrice, mrp, sku, hsn, gst, photos, description]);
  
  // Calculate exact step based on completion to let user scroll/progress
  useEffect(() => {
    const isStep1Complete = fieldCompletion.name && fieldCompletion.category && fieldCompletion.brand;
    const isStep2Complete = isStep1Complete && (sellingPrice && mrp && costPrice && sku && hsn && gst);
    const isStep3Complete = isStep2Complete && (photos || description);
    
    if (!isStep1Complete) setCurrentStep(0);
    else if (!isStep2Complete) setCurrentStep(1);
    else if (!isStep3Complete) setCurrentStep(2);
    else setCurrentStep(3);
  }, [fieldCompletion, sellingPrice, mrp, costPrice, sku, hsn, gst, photos, description]);
  
  // Fetch predictions with debounce
  useEffect(() => {
    let isMounted = true;
    if (name.length < 2) {
      setPredictions(null);
      return;
    }
    
    const delay = setTimeout(async () => {
      const res = await predictionRepository.predict(name);
      if (isMounted && res) {
        setPredictions(res);
        
        // Auto-select top category/brand if not manually set
        if (res.categories?.length > 0 && (!selectedCategory || !isCategoryManual)) {
          setSelectedCategory(res.categories[0].value);
        }
        if (res.brands?.length > 0 && (!selectedBrand || !isBrandManual)) {
          setSelectedBrand(res.brands[0].value);
        }
        if (res.suggestedSku && !sku && skuAutoSuggestion) {
          setSku(res.suggestedSku);
        }
        if (res.hsns?.length > 0 && !hsn && hsnAutoSuggestion) {
          setHsn(res.hsns[0].value);
        }
        if (res.gsts?.length > 0 && !gst) {
          setGst(res.gsts[0].value);
        }
      }
    }, 200);
    
    return () => clearTimeout(delay);
  }, [name, selectedCategory, selectedBrand, sku, hsn, gst, skuAutoSuggestion, hsnAutoSuggestion]);
  
  const truncateText = (str, len = 35) => str.length > len ? str.substring(0, len - 3) + '...' : str;
  
  // Handle adding quantity to existing item
  const handleAddQty = async (itemId, qty) => {
    const qtyNum = parseInt(qty) || 1;
    const updatedItem = await predictionRepository.addQuantityToItem(itemId, qtyNum);
    if (updatedItem) {
      setShowSaveResultPopup(true);
      setSaveResultData({
        type: 'qty_added',
        itemName: updatedItem.item_name,
        qtyAdded: qtyNum,
        newStock: updatedItem.current_stock,
        message: `Added ${qtyNum} units to "${truncateText(updatedItem.item_name)}". New stock: ${updatedItem.current_stock}`
      });
      setName('');
    }
  };
  
  // Handle selecting an existing item
  const handleSelectItem = (item) => {
    setName(item.item_name);
    setIsSelectedItemMode(true);
    if (item.selling_price) setSellingPrice(item.selling_price.toString());
    if (item.cost_price) setCostPrice(item.cost_price.toString());
    if (item.mrp) setMrp(item.mrp.toString());
    if (item.category_name) setSelectedCategory(item.category_name);
    if (item.brand_name && item.brand_name !== '-') setSelectedBrand(item.brand_name);
    if (item.sku) setSku(item.sku);
    if (item.hsn_sac_code) setHsn(item.hsn_sac_code);
    if (item.gst_rate_override) setGst(`${item.gst_rate_override}%`);
  };

  const handleNameChange = (val) => {
    setName(val);
    
    // Clear everything if input is completely empty
    if (val.trim() === '') {
      setIsSelectedItemMode(false);
      setSellingPrice('');
      setCostPrice('');
      setMrp('');
      setSku('');
      setHsn('');
      setGst('');
      setSelectedCategory('');
      setSelectedBrand('');
      return;
    }
    
    // If it was an existing item, and they start typing something else, clear pricing/details
    if (isSelectedItemMode) {
      setIsSelectedItemMode(false);
      setSellingPrice('');
      setCostPrice('');
      setMrp('');
      setSku('');
      setHsn('');
      setGst('');
    }
  };
  
  const numSelling = parseFloat(sellingPrice);
  const numMrp = parseFloat(mrp);
  const numCost = parseFloat(costPrice);

  const sellingError = (numMrp && numSelling > numMrp) ? 'Cannot exceed MRP' : null;
  const costError = (numSelling && numCost > numSelling) ? 'Cannot exceed Selling Price' : null;
  const mrpError = (numSelling && numMrp < numSelling) ? 'Cannot be less than Selling Price' : null;
  
  // Very Quick Save
  const handleQuickSave = () => {
    if (!name || !sellingPrice) {
      showNotification(
        <><b>Name</b> and <b>Selling Price</b> are required for a <b>Quick Save</b>.</>, 
        "error"
      );
      return;
    }
    if (sellingError || costError || mrpError) {
      showNotification(
        <>Please fix the <b>pricing errors</b> before saving.</>, 
        "error"
      );
      return;
    }
    
    // Trigger popup
    showNotification(
      <>Item <b style={{color: '#064e3b'}}>"{name}"</b> is <b>Quick Saved</b>. You can complete details later.</>, 
      "success"
    );
    
    // Simulate refresh/reset
    setName('');
    setSellingPrice('');
    setMrp('');
    setCostPrice('');
    setSku('');
    setHsn('');
    setGst('');
    setSelectedCategory('');
    setIsCategoryManual(false);
    setSelectedBrand('');
    setIsBrandManual(false);
    setIsSelectedItemMode(false);
    
    onSave?.({ 
      name, 
      sellingPrice,
      selectedCategory,
      selectedBrand,
      quickSaved: true
    });
  };
  
  // Full Save
  const handleFullSave = () => {
    if (!name) return;
    
    if (sellingError || costError || mrpError) {
      showNotification(
        <>Please fix the <b>pricing errors</b> before saving.</>, 
        "error"
      );
      return;
    }
    
    const messages = {
      very_quick: `"${truncateText(name)}" saved. Minimal entry — update details later.`,
      complete: `"${truncateText(name)}" saved with all details filled.`
    };
    
    const isComplete = currentStep === 3;
    
    onSave?.({
      name,
      sellingPrice: parseFloat(sellingPrice) || null,
      costPrice: parseFloat(costPrice) || null,
      mrp: parseFloat(mrp) || null,
      category: selectedCategory,
      brand: selectedBrand,
      sku: sku,
      hsn: hsn,
      gst: gst,
      hierarchySystem,
      inventorySystem,
      type: isComplete ? 'complete' : 'very_quick'
    });
    showNotification(
      <>Item <b style={{color: '#064e3b'}}>"{name}"</b> saved successfully.</>, 
      "success"
    );
    setName('');
    setSellingPrice('');
    setCostPrice('');
    setMrp('');
    setSku('');
    setHsn('');
  };
  
  const isService = entryMode === 'service';
  
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100%', position: 'relative' }}>
      {/* Modern Toast Notification */}
      {notification && (
        <div style={{
          position: 'absolute',
          top: '20px',
          right: '20px',
          zIndex: 1000,
          background: notification.type === 'error' ? '#fef2f2' : '#f0fdf4',
          border: `1px solid ${notification.type === 'error' ? '#fecaca' : '#bbf7d0'}`,
          borderRadius: '8px',
          padding: '12px 16px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
          animation: 'slideInRight 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
          maxWidth: '350px'
        }}>
          <div style={{
            background: notification.type === 'error' ? '#ef4444' : '#22c55e',
            borderRadius: '50%',
            padding: '4px',
            color: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            {notification.type === 'error' ? <X size={14} strokeWidth={3} /> : <Check size={14} strokeWidth={3} />}
          </div>
          <span style={{
            color: notification.type === 'error' ? '#991b1b' : '#166534',
            fontSize: '13px',
            fontWeight: 500,
            lineHeight: 1.4
          }}>
            {notification.msg}
          </span>
          <style>
            {`
              @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
              }
            `}
          </style>
        </div>
      )}
      
      {/* ─── HEADER ─── */}
      <div style={{ 
        background: 'white',
        flexShrink: 0,
        position: 'sticky',
        top: 0,
        zIndex: 10,
        boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)'
      }}>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          padding: '12px 16px 8px 16px',
          maxWidth: '600px',
          margin: '0 auto'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {entryMode === 'item' ? (
            <Package size={16} style={{ color: '#2563eb' }} />
          ) : (
            <Briefcase size={16} style={{ color: '#f97316' }} />
          )}
          <span style={{ 
            fontSize: '14px', 
            fontWeight: 600, 
            color: '#0f172a',
          }}>
            {isService ? 'Service Entry Form' : 'Item Entry Form'}
          </span>
        </div>
        
        {/* Toggle */}
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '8px'
        }}>
          <span style={{ 
            fontSize: '12px', 
            fontWeight: entryMode === 'item' ? 600 : 400,
            color: entryMode === 'item' ? '#0f172a' : '#94a3b8',
            transition: 'all 0.2s'
          }}>Item</span>
          <div
            onClick={() => !hasStarted && setEntryMode(entryMode === 'item' ? 'service' : 'item')}
            style={{
              width: '36px',
              height: '20px',
              background: entryMode === 'item' 
                ? 'linear-gradient(90deg, #3b82f6, #2563eb)' 
                : 'linear-gradient(90deg, #fb923c, #f97316)',
              borderRadius: '10px',
              position: 'relative',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
            }}
          >
            <div style={{
              width: '16px',
              height: '16px',
              background: 'white',
              borderRadius: '50%',
              position: 'absolute',
              top: '2px',
              left: entryMode === 'item' ? '2px' : '18px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
              transition: 'left 0.3s ease'
            }} />
          </div>
          <span style={{ 
            fontSize: '12px', 
            fontWeight: entryMode === 'service' ? 600 : 400,
            color: entryMode === 'service' ? '#0f172a' : '#94a3b8',
            transition: 'all 0.2s'
          }}>Service</span>
        </div>
        </div>

        {/* ─── PROGRESS BAR ACTING AS BOTTOM BORDER ─── */}
        <div style={{ maxWidth: '600px', margin: '0 auto', padding: '0 16px', transform: 'translateY(50%)' }}>
          <StepProgressBar 
            steps={FORM_STEPS} 
            currentStep={currentStep} 
            fieldCompletion={fieldCompletion} 
          />
        </div>
      </div>
      
      {/* ─── SCROLLABLE CONTENT ─── */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '12px 16px', background: '#f8fafc' }}>
        
        {/* ─── STEP 1: IDENTITY ─── */}
        <div style={{ background: 'white', padding: '16px', borderRadius: '12px', border: '1px solid #e2e8f0', marginBottom: '12px' }}>
          <div style={{ fontSize: '12px', fontWeight: 700, color: '#0f172a', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            Step 1: Identity
          </div>
          
          <EnhancedItemNameInput 
            value={name}
            onChange={handleNameChange}
            predictions={predictions}
            onAddQty={handleAddQty}
            onSelectItem={handleSelectItem}
            isService={isService}
            onEnterNext={() => categoryRef.current?.focus()}
            innerRef={nameRef}
          />
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginTop: '16px' }}>
            {(() => {
              const catMap = new Map();
              mockItems.forEach(i => {
                if (i.category_name) catMap.set(i.category_name.toLowerCase(), { value: i.category_name, confidence: undefined });
              });
              predictions?.categories?.forEach(p => {
                catMap.set(p.value.toLowerCase(), p);
              });
              const mergedCategories = Array.from(catMap.values()).sort((a, b) => (b.confidence || 0) - (a.confidence || 0));

              const brandMap = new Map();
              mockItems.forEach(i => {
                if (i.brand_name && i.brand_name !== '-') brandMap.set(i.brand_name.toLowerCase(), { value: i.brand_name, confidence: undefined });
              });
              predictions?.brands?.forEach(p => {
                brandMap.set(p.value.toLowerCase(), p);
              });
              const mergedBrands = Array.from(brandMap.values()).sort((a, b) => (b.confidence || 0) - (a.confidence || 0));

              return (
                <>
                  <CategoryDropdown
                    label="Category"
                    categories={mergedCategories}
                    value={selectedCategory}
                    itemName={name}
                    onChange={(val) => { setSelectedCategory(val); setIsCategoryManual(true); }}
                    innerRef={categoryRef}
                    onEnterNext={() => brandRef.current?.focus()}
                  />
                  <CategoryDropdown
                    label="Brand"
                    categories={mergedBrands}
                    value={selectedBrand}
                    itemName={name}
                    onChange={(val) => { setSelectedBrand(val); setIsBrandManual(true); }}
                    innerRef={brandRef}
                    onEnterNext={() => sellingPriceRef.current?.focus()}
                  />
                </>
              );
            })()}
          </div>
        </div>

        {/* ─── STEP 2: PRICING & TAX ─── */}
        <div style={{ background: 'white', padding: '16px', borderRadius: '12px', border: '1px solid #e2e8f0', marginBottom: '12px', opacity: currentStep >= 1 ? 1 : 0.6 }}>
          <div style={{ fontSize: '12px', fontWeight: 700, color: '#0f172a', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            Step 2: Pricing & Tax
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '11px', color: sellingError ? '#ef4444' : '#64748b', marginBottom: '6px', fontWeight: 600 }}>Selling Price *</label>
              <input 
                ref={sellingPriceRef}
                type="number" 
                value={sellingPrice} 
                onChange={e => setSellingPrice(e.target.value)} 
                onKeyDown={e => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    if (e.shiftKey) handleQuickSave();
                    else mrpRef.current?.focus();
                  }
                }}
                placeholder="₹" 
                style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: `1px solid ${sellingError ? '#ef4444' : '#e2e8f0'}`, outline: 'none', fontSize: '14px', background: sellingError ? '#fef2f2' : 'white' }} 
              />
              {sellingError && <div style={{ fontSize: '10px', color: '#ef4444', marginTop: '4px' }}>{sellingError}</div>}
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-end', paddingBottom: sellingError ? '18px' : '0' }}>
              <button
                ref={quickSaveRef}
                tabIndex={-1}
                onClick={handleQuickSave}
                onKeyDown={e => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleQuickSave();
                  }
                }}
                style={{
                  height: '36px',
                  width: '100%',
                  background: 'linear-gradient(135deg, #3b82f6, #2563eb)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontWeight: 600,
                  fontSize: '13px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px'
                }}
              >
                <Zap size={14} fill="currentColor" /> Quick Save
              </button>
            </div>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '11px', color: mrpError ? '#ef4444' : '#64748b', marginBottom: '6px', fontWeight: 600 }}>MRP</label>
              <input 
                ref={mrpRef}
                type="number" 
                value={mrp} 
                onChange={e => setMrp(e.target.value)} 
                onKeyDown={e => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    if (e.shiftKey) handleQuickSave();
                    else costPriceRef.current?.focus();
                  }
                }}
                placeholder="₹" 
                style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: `1px solid ${mrpError ? '#ef4444' : '#e2e8f0'}`, outline: 'none', fontSize: '14px', background: mrpError ? '#fef2f2' : 'white' }} 
              />
              {mrpError && <div style={{ fontSize: '10px', color: '#ef4444', marginTop: '4px' }}>{mrpError}</div>}
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '11px', color: costError ? '#ef4444' : '#64748b', marginBottom: '6px', fontWeight: 600 }}>Cost Price</label>
              <input 
                ref={costPriceRef}
                type="number" 
                value={costPrice} 
                onChange={e => setCostPrice(e.target.value)} 
                onKeyDown={e => {
                  if (e.key === 'Enter' && e.shiftKey) {
                    e.preventDefault();
                    handleQuickSave();
                  }
                }}
                placeholder="₹" 
                style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: `1px solid ${costError ? '#ef4444' : '#e2e8f0'}`, outline: 'none', fontSize: '14px', background: costError ? '#fef2f2' : 'white' }} 
              />
              {costError && <div style={{ fontSize: '10px', color: '#ef4444', marginTop: '4px' }}>{costError}</div>}
            </div>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <label style={{ fontSize: '11px', color: '#64748b', fontWeight: 600 }}>SKU</label>
                <div style={{ fontSize: '10px', color: '#3b82f6', display: 'flex', alignItems: 'center', cursor: 'pointer' }} onClick={() => setSkuAutoSuggestion(!skuAutoSuggestion)}>
                  {skuAutoSuggestion ? 'Auto ON' : 'Auto OFF'}
                </div>
              </div>
              <input type="text" value={sku} onChange={e => setSku(e.target.value)} onKeyDown={e => { if (e.key === 'Enter' && e.shiftKey) { e.preventDefault(); handleQuickSave(); } }} placeholder="SKU" style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #e2e8f0', outline: 'none', fontSize: '14px' }} />
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <label style={{ fontSize: '11px', color: '#64748b', fontWeight: 600 }}>HSN/SAC Code</label>
                <div style={{ fontSize: '10px', color: '#3b82f6', display: 'flex', alignItems: 'center', cursor: 'pointer' }} onClick={() => setHsnAutoSuggestion(!hsnAutoSuggestion)}>
                  {hsnAutoSuggestion ? 'Auto ON' : 'Auto OFF'}
                </div>
              </div>
              <input type="text" value={hsn} onChange={e => setHsn(e.target.value)} onKeyDown={e => { if (e.key === 'Enter' && e.shiftKey) { e.preventDefault(); handleQuickSave(); } }} placeholder="HSN" style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #e2e8f0', outline: 'none', fontSize: '14px' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '11px', color: '#64748b', marginBottom: '6px', fontWeight: 600 }}>GST %</label>
              <select value={gst} onChange={e => setGst(e.target.value)} onKeyDown={e => { if (e.key === 'Enter' && e.shiftKey) { e.preventDefault(); handleQuickSave(); } }} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #e2e8f0', outline: 'none', fontSize: '14px', background: 'white' }}>
                <option value="">Select GST</option>
                <option value="0%">0%</option>
                <option value="5%">5%</option>
                <option value="12%">12%</option>
                <option value="18%">18%</option>
                <option value="28%">28%</option>
              </select>
            </div>
          </div>
        </div>

        {/* ─── STEP 3: MEDIA & DESC ─── */}
        <div style={{ background: 'white', padding: '16px', borderRadius: '12px', border: '1px solid #e2e8f0', marginBottom: '12px', opacity: currentStep >= 2 ? 1 : 0.6 }}>
          <div style={{ fontSize: '12px', fontWeight: 700, color: '#0f172a', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            Step 3: Media & Desc
          </div>
          <div style={{ display: 'flex', gap: '12px' }}>
            <div style={{ width: '120px', height: '120px', border: '2px dashed #cbd5e1', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8', cursor: 'pointer', flexDirection: 'column', gap: '8px' }} onClick={() => setPhotos(true)}>
              <Plus size={24} />
              <span style={{ fontSize: '11px' }}>{photos ? '1 Added' : 'Add Photo'}</span>
            </div>
            <textarea 
              placeholder="Product description..."
              value={description}
              onChange={e => setDescription(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter' && e.shiftKey) { e.preventDefault(); handleQuickSave(); } }}
              style={{ flex: 1, padding: '8px', borderRadius: '8px', border: '1px solid #e2e8f0', outline: 'none', fontSize: '13px', resize: 'none' }}
            />
          </div>
        </div>

        {/* ─── STEP 4: SYSTEM LOGIC ─── */}
        <div style={{ background: 'white', padding: '16px', borderRadius: '12px', border: '1px solid #e2e8f0', marginBottom: '12px', opacity: currentStep >= 3 ? 1 : 0.6 }}>
          <div style={{ fontSize: '12px', fontWeight: 700, color: '#0f172a', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            Step 4: System Logic
          </div>
          <div style={{ display: 'flex', gap: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div onClick={() => setHierarchySystem(!hierarchySystem)} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                {hierarchySystem ? <ToggleRight size={24} color="#2563eb" /> : <ToggleLeft size={24} color="#94a3b8" />}
              </div>
              <span style={{ fontSize: '13px', color: '#475569', fontWeight: 500 }}>Hierarchy System</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div onClick={() => setInventorySystem(!inventorySystem)} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                {inventorySystem ? <ToggleRight size={24} color="#2563eb" /> : <ToggleLeft size={24} color="#94a3b8" />}
              </div>
              <span style={{ fontSize: '13px', color: '#475569', fontWeight: 500 }}>Inventory System</span>
            </div>
          </div>
        </div>
        

        {/* ─── ADVANCED SETUP (START AREA) ─── */}
        <div style={{ 
          background: 'white', 
          border: '1px solid #e2e8f0', 
          borderRadius: '12px', 
          marginBottom: '12px',
          overflow: 'hidden'
        }}>
          <div 
            onClick={() => setShowAdvanced(!showAdvanced)}
            style={{ 
              padding: '12px 16px', 
              background: '#f1f5f9', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'space-between',
              cursor: 'pointer',
              borderBottom: showAdvanced ? '1px solid #e2e8f0' : 'none'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Settings size={16} color="#64748b" />
              <span style={{ fontSize: '13px', fontWeight: 600, color: '#475569', letterSpacing: '0.5px' }}>
                ADVANCED SETUP (START AREA)
              </span>
            </div>
            {showAdvanced ? <ChevronDown size={16} color="#64748b" /> : <ChevronRight size={16} color="#64748b" />}
          </div>
          
          {showAdvanced && (
            <div style={{ padding: '16px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
                {/* Variant Toggle */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div onClick={() => setEnableVariants(!enableVariants)} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                    {enableVariants ? <ToggleRight size={24} color="#2563eb" /> : <ToggleLeft size={24} color="#94a3b8" />}
                  </div>
                  <span style={{ fontSize: '13px', color: '#475569', fontWeight: 500 }}>Enable Variants</span>
                </div>
                {/* Dynamic Specs Toggle */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div onClick={() => setEnableDynamicSpecs(!enableDynamicSpecs)} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                    {enableDynamicSpecs ? <ToggleRight size={24} color="#2563eb" /> : <ToggleLeft size={24} color="#94a3b8" />}
                  </div>
                  <span style={{ fontSize: '13px', color: '#475569', fontWeight: 500 }}>Enable Dynamic Specs</span>
                </div>
                {/* Shipping Toggle */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div onClick={() => setEnableShipping(!enableShipping)} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                    {enableShipping ? <ToggleRight size={24} color="#2563eb" /> : <ToggleLeft size={24} color="#94a3b8" />}
                  </div>
                  <span style={{ fontSize: '13px', color: '#475569', fontWeight: 500 }}>Enable Shipping</span>
                </div>
                {/* SEO Toggle */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div onClick={() => setEnableSeo(!enableSeo)} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                    {enableSeo ? <ToggleRight size={24} color="#2563eb" /> : <ToggleLeft size={24} color="#94a3b8" />}
                  </div>
                  <span style={{ fontSize: '13px', color: '#475569', fontWeight: 500 }}>Enable SEO</span>
                </div>
              </div>
              
              {enableDynamicSpecs && (
                <div style={{ padding: '8px', background: '#f8fafc', borderRadius: '8px', border: '1px dashed #cbd5e1' }}>
                  <div style={{ fontSize: '12px', fontWeight: 600, color: '#64748b', marginBottom: '8px' }}>DYNAMIC SPECIFICATIONS (STAR FIELDS)</div>
                  <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                    <input type="text" placeholder="Size" defaultValue="Size" style={{ padding: '6px 10px', borderRadius: '6px', border: '1px solid #e2e8f0', width: '100px', fontSize: '12px' }} />
                    <input type="text" placeholder="Value (e.g. XL)" style={{ padding: '6px 10px', borderRadius: '6px', border: '1px solid #e2e8f0', flex: 1, fontSize: '12px' }} />
                  </div>
                  <button style={{ fontSize: '12px', color: '#2563eb', background: 'none', border: 'none', fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Plus size={14} /> Add Custom Field
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      
      {/* ─── FOOTER ACTIONS ─── */}
      <div style={{ padding: '12px 16px', borderTop: '1px solid #e2e8f0', background: 'white', display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
        <button style={{ padding: '10px 16px', background: 'white', border: '1px solid #cbd5e1', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, color: '#475569', fontSize: '13px' }}>
          Mark as Published
        </button>
        <button onClick={handleFullSave} disabled={!name} style={{ padding: '10px 24px', background: !name ? '#cbd5e1' : '#0f172a', color: 'white', border: 'none', borderRadius: '8px', cursor: !name ? 'not-allowed' : 'pointer', fontWeight: 600, fontSize: '13px', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Check size={16} /> Save & Next
        </button>
      </div>

      {/* ─── POPUPS REMOVED (Handled by Toast) ─── */}
    </div>
  );
}

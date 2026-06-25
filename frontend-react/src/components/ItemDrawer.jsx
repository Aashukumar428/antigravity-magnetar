import React, { useState, useEffect, useRef } from "react";
import Item360Panel from "./Item360Panel";
import { 
  UploadCloud, FileText, ChevronRight, Barcode, Tag, Settings, FileBox, Box, Briefcase, 
  Copy, AlertCircle, FilePlus, ChevronDown, ChevronUp, CheckCircle, Search, Clock, 
  Image as ImageIcon, Check, LayoutTemplate
} from "lucide-react";

// --- SEARCHABLE SELECT COMPONENT ---
function SearchableSelect({ value, onChange, options, placeholder }) {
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
        style={{ padding: '12px 16px', boxSizing: 'border-box' }}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span style={{ color: selectedLabel ? '#0f172a' : '#94a3b8', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {selectedLabel || placeholder}
        </span>
        <ChevronDown size={16} color="#64748b" />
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
            <div style={{ padding: '16px', textAlign: 'center', color: '#94a3b8', fontSize: '13px' }}>
              No results found
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// --- MAIN DRAWER COMPONENT ---
function ItemDrawer({ isOpen, mode, item, onClose, onEdit, onSave }) {
  // drawerMode: CREATE_QUICK, CREATE_FULL, VIEW_FULL, EDIT_FULL, DUPLICATE
  const initialMode = mode === 'create' ? 'CREATE_QUICK' : (mode === 'edit' ? 'EDIT_FULL' : 'VIEW_FULL');
  const [drawerMode, setDrawerMode] = useState(initialMode);
  const [setupStep, setSetupStep] = useState(1);
  const [activeTab, setActiveTab] = useState("basic");
  
  const [isDirty, setIsDirty] = useState(false);
  const [showCloseWarning, setShowCloseWarning] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [isReadinessOpen, setIsReadinessOpen] = useState(true);
  
  const [formData, setFormData] = useState({
    itemName: "",
    sku: "",
    sellingPrice: "",
    costPrice: "",
    trackInventory: false,
    addTax: false,
    addPricing: false,
    uploadImage: false,
    uploadDocs: false,
    brand: "",
    itemType: "",
    category: "",
    uom: "",
    barcode: "",
    description: "",
    history: []
  });

  const nameInputRef = useRef(null);
  const priceInputRef = useRef(null);
  const drawerRef = useRef(null);

  // Reset state on open/mode change
  useEffect(() => {
    if (mode === 'create') {
      setFormData({
        itemName: "", sku: "", sellingPrice: "", costPrice: "", trackInventory: false, addTax: false, addPricing: false, uploadImage: false, uploadDocs: false, brand: "", itemType: "", category: "", uom: "", barcode: "", description: "", history: []
      });
      setIsDirty(false);
      setSetupStep(1);
      setDrawerMode('CREATE_QUICK');
    } else if (mode === 'edit') {
      setDrawerMode('EDIT_FULL');
      setActiveTab('basic');
    } else if (mode === 'view') {
      setDrawerMode('VIEW_FULL');
    }
  }, [mode, item]);

  // Handle outside clicks
  useEffect(() => {
    const handleDocumentClick = (e) => {
      if (!isOpen) return; // Ignore clicks if drawer is closed
      if (drawerMode === 'VIEW_FULL') return;
      if (!drawerRef.current) return;
      
      // If clicking inside the drawer or any dropdown/modal that might be appended to body, do nothing
      if (drawerRef.current.contains(e.target)) return;

      // Allow clicks on search bar specifically
      if (e.target.closest('.controls-search-bar') || e.target.closest('input[type="search"]')) return;

      // Block all other clicks from triggering background actions
      e.stopPropagation();
      e.preventDefault();

      // Clicked outside!
      if (isDirty) {
        setShowCloseWarning(true);
      } else {
        onClose();
      }
    };

    document.addEventListener('click', handleDocumentClick, true);
    return () => document.removeEventListener('click', handleDocumentClick, true);
  }, [drawerMode, isDirty, onClose, isOpen]);

  // Auto-focus on inputs per step
  useEffect(() => {
    if (drawerMode === 'CREATE_QUICK') {
      if (setupStep === 2) {
        setTimeout(() => {
          nameInputRef.current?.focus();
        }, 300);
      } else if (setupStep === 3) {
        setTimeout(() => {
          priceInputRef.current?.focus();
        }, 300);
      }
    }
  }, [drawerMode, setupStep]);

  // Keyboard Navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (drawerMode === 'VIEW_FULL') return;

      if (e.key === 'Escape') {
        if (isDirty) {
          setShowCloseWarning(true);
        } else {
          onClose();
        }
      }
      
      if (e.key === 'Enter' && !e.ctrlKey && !e.metaKey) {
        if (drawerMode === 'CREATE_QUICK' && setupStep === 2 && formData.itemName) {
          setSetupStep(3);
        }
      }

      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        if (drawerMode === 'CREATE_FULL' || drawerMode === 'EDIT_FULL') {
          handleSaveFull();
        } else if (drawerMode === 'CREATE_QUICK' && setupStep === 3) {
          handleCreateItem();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isDirty, drawerMode, setupStep, formData, onClose, onSave]);

  // Readiness Calculations
  const calcBasic = () => {
    let score = 0;
    if (formData.itemName) score += 50;
    if (formData.category) score += 25;
    if (formData.uom) score += 25;
    return score;
  };
  
  const calcPricing = () => (formData.sellingPrice ? 100 : 0);
  const calcInventory = () => {
    if (!formData.trackInventory) return 0;
    return 100; // Simplified
  };
  const calcTax = () => (formData.addTax ? 100 : 0);

  const scores = {
    basic: calcBasic(),
    pricing: calcPricing(),
    inventory: formData.itemType === 'SERVICE' ? 100 : calcInventory(),
    tax: calcTax()
  };

  const totalScore = Math.round((scores.basic + scores.pricing + scores.inventory + scores.tax) / 4);

  const handleChange = (e) => {
    setIsDirty(true);
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleTemplateSelect = (template) => {
    const baseData = { ...formData };
    if (template === 'PRODUCT') {
      baseData.itemType = 'GOODS';
      baseData.trackInventory = true;
      baseData.addTax = true;
    } else if (template === 'SERVICE') {
      baseData.itemType = 'SERVICE';
      baseData.trackInventory = false;
      baseData.addTax = true;
    } else if (template === 'BLANK') {
      baseData.itemType = 'GOODS';
      baseData.trackInventory = false;
      baseData.addTax = false;
    }
    setFormData(baseData);
    setSetupStep(2);
    setIsDirty(true);
  };

  const handleCreateItem = () => {
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    setFormData(prev => ({
      ...prev,
      history: [{ action: '✓ Item Created', date: 'Today', time: timeStr, user: 'Admin User' }]
    }));

    setToastMessage(`✓ ${formData.itemName || 'Item'} created successfully.`);
    setShowToast(true);
    
    // Animation sequence
    setTimeout(() => {
      setDrawerMode('CREATE_FULL');
      setActiveTab('basic');
      setIsReadinessOpen(true);
    }, 100);

    setTimeout(() => setShowToast(false), 4000);
    setIsDirty(true);
  };

  const handleSaveFull = () => {
    onSave?.(formData);
    setIsDirty(false);
    onClose();
  };

  // Mock Dropdown Options
  const categoryOptions = [
    { group: 'Recently Used', items: [{label: 'Electronics > Laptop', value: 'Electronics > Laptop'}, {label: 'Sports', value: 'Sports'}] },
    { group: 'All Categories', items: [{label: 'Electronics', value: 'Electronics'}, {label: 'Office Supplies', value: 'Office Supplies'}, {label: 'Services > Installation', value: 'Services > Installation'}] }
  ];

  const brandOptions = [
    { group: 'Recently Used', items: [{label: 'Dell', value: 'Dell'}, {label: 'Apple', value: 'Apple'}] },
    { group: 'All Brands', items: [{label: 'Cosco', value: 'Cosco'}, {label: 'Nivia', value: 'Nivia'}, {label: 'Samsung', value: 'Samsung'}] }
  ];

  const uomOptions = [
    { group: 'Recently Used', items: [{label: 'Pieces (PCS)', value: 'PCS'}] },
    { group: 'All Units', items: [{label: 'Kilograms (KGS)', value: 'KGS'}, {label: 'Liters (LTR)', value: 'LTR'}, {label: 'Boxes (BOX)', value: 'BOX'}] }
  ];

  // Dynamic Header Text
  const getHeaderText = () => {
    if (drawerMode === 'CREATE_QUICK') {
      if (setupStep === 1) return 'New Item';
      if (setupStep === 2) return formData.itemType === 'SERVICE' ? 'Create Service' : 'Create Product';
      if (setupStep === 3) return formData.itemName || 'Pricing';
    }
    if (drawerMode === 'CREATE_FULL') return formData.itemName || 'Setup Item';
    if (drawerMode === 'EDIT_FULL') return `Edit ${formData.itemName || 'Item'}`;
    return formData.itemName || 'View Item';
  };

  if (drawerMode === 'VIEW_FULL') {
    return <Item360Panel item={item} onClose={onClose} onEdit={onEdit} />;
  }

  return (
    <aside ref={drawerRef} className="item-360-panel" style={{ width: '100%', height: '100%', position: 'relative' }}>
      
      {showToast && (
        <div style={{ position: 'absolute', top: '16px', left: '50%', transform: 'translateX(-50%)', background: '#10b981', color: 'white', padding: '10px 20px', borderRadius: '24px', fontSize: '14px', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '8px', zIndex: 200, boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)', animation: 'fadeInDown 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)' }}>
          {toastMessage}
        </div>
      )}

      {showCloseWarning && (
        <div className="unsaved-warning-overlay">
          <div className="unsaved-warning-modal">
            <div style={{display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', color: '#f59e0b'}}>
              <AlertCircle size={20} />
              <h3 style={{margin: 0}}>You have unsaved changes.</h3>
            </div>
            <p>Saving as Draft preserves your work so you can continue later.</p>
            <div className="unsaved-actions">
              <button style={{background: '#f1f5f9', color: '#475569', border: 'none', padding: '10px', borderRadius: '6px', fontWeight: '500', cursor: 'pointer'}} onClick={() => setShowCloseWarning(false)}>Continue Editing</button>
              <button className="btn-primary" onClick={() => { onSave?.(formData); onClose(); }}>Save Draft</button>
              <button className="btn-discard" onClick={() => { setShowCloseWarning(false); onClose(); }}>Discard Changes</button>
            </div>
          </div>
        </div>
      )}

      {/* STICKY HEADER */}
      <div className="drawer-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 24px', flexShrink: 0 }}>
        <div style={{ flex: 1 }}>
          <span className="drawer-kicker" style={{ fontSize: '18px', fontWeight: 'bold', color: '#0f172a', transition: 'all 0.3s' }}>
            {getHeaderText()}
          </span>
        </div>

        <div className="drawer-header-actions" style={{ flex: 1, justifyContent: 'flex-end', display: 'flex' }}>
          {drawerMode === 'CREATE_QUICK' && setupStep === 1 && (
            <button className="btn-action" style={{marginRight: '8px', fontSize: '12px', background: 'transparent', border: '1px solid #e2e8f0', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center'}} title="Duplicate existing item data">
              <Copy size={14} style={{marginRight: '4px'}}/> Copy Existing
            </button>
          )}
          <button type="button" className="drawer-close-btn" onClick={() => isDirty ? setShowCloseWarning(true) : onClose()} aria-label="Close" style={{background: 'transparent', border: 'none', color: '#94a3b8', fontSize: '24px', cursor: 'pointer', padding: 0, width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>×</button>
        </div>
      </div>

      {/* SCROLLABLE CONTENT */}
      <div className="drawer-content" style={{ padding: drawerMode === 'CREATE_QUICK' ? '0' : '24px', overflowY: 'auto', overflowX: 'hidden', flex: 1, minHeight: 0 }}>
        
        {drawerMode === 'CREATE_QUICK' ? (
          <div className="slider-container" style={{ transform: `translateX(-${(setupStep - 1) * 33.333}%)`, height: '100%' }}>
            
            {/* CAROUSEL STEP 1: TEMPLATE */}
            <div className="slider-card" style={{ padding: '32px 24px' }}>
              <div className="type-selection-container" style={{maxWidth: '400px', margin: '0 auto'}}>
                <h2 style={{margin: '0 0 8px 0', fontSize: '20px', color: '#0f172a'}}>Choose Template</h2>
                <p style={{margin: '0 0 24px 0', fontSize: '14px', color: '#64748b'}}>Start from a template to configure standard rules automatically.</p>
                
                <div className="type-selector-card" onClick={() => handleTemplateSelect('PRODUCT')} style={{display: 'flex', padding: '16px', border: '1px solid #e2e8f0', borderRadius: '12px', marginBottom: '12px', cursor: 'pointer', alignItems: 'center', gap: '16px', background: 'white', transition: 'all 0.2s', boxShadow: '0 1px 2px rgba(0,0,0,0.05)'}}>
                  <div className="type-icon" style={{background: '#eff6ff', color: '#3b82f6', padding: '12px', borderRadius: '8px'}}><Box size={24} /></div>
                  <div className="type-info" style={{flex: 1}}>
                    <h3 style={{margin: '0 0 4px 0', fontSize: '15px', color: '#0f172a'}}>Inventory Product</h3>
                    <p style={{margin: 0, fontSize: '13px', color: '#64748b'}}>Physical items you buy, sell, and track.</p>
                  </div>
                  <ChevronRight size={20} color="#94a3b8" />
                </div>

                <div className="type-selector-card" onClick={() => handleTemplateSelect('SERVICE')} style={{display: 'flex', padding: '16px', border: '1px solid #e2e8f0', borderRadius: '12px', marginBottom: '12px', cursor: 'pointer', alignItems: 'center', gap: '16px', background: 'white', transition: 'all 0.2s', boxShadow: '0 1px 2px rgba(0,0,0,0.05)'}}>
                  <div className="type-icon" style={{background: '#eff6ff', color: '#3b82f6', padding: '12px', borderRadius: '8px'}}><Briefcase size={24} /></div>
                  <div className="type-info" style={{flex: 1}}>
                    <h3 style={{margin: '0 0 4px 0', fontSize: '15px', color: '#0f172a'}}>Service</h3>
                    <p style={{margin: 0, fontSize: '13px', color: '#64748b'}}>Intangible offerings without inventory.</p>
                  </div>
                  <ChevronRight size={20} color="#94a3b8" />
                </div>

                <div className="type-selector-card" onClick={() => handleTemplateSelect('BLANK')} style={{display: 'flex', padding: '16px', border: '1px solid #e2e8f0', borderRadius: '12px', marginBottom: '12px', cursor: 'pointer', alignItems: 'center', gap: '16px', background: '#f8fafc', transition: 'all 0.2s'}}>
                  <div className="type-icon" style={{background: '#e2e8f0', color: '#64748b', padding: '12px', borderRadius: '8px'}}><FilePlus size={24} /></div>
                  <div className="type-info" style={{flex: 1}}>
                    <h3 style={{margin: '0 0 4px 0', fontSize: '15px', color: '#475569'}}>Blank Item</h3>
                    <p style={{margin: 0, fontSize: '13px', color: '#64748b'}}>Start from scratch with no defaults.</p>
                  </div>
                  <ChevronRight size={20} color="#94a3b8" />
                </div>

                <div className="carousel-dots">
                  <div className={`carousel-dot ${setupStep === 1 ? 'active' : ''}`}></div>
                  <div className={`carousel-dot ${setupStep === 2 ? 'active' : ''}`}></div>
                  <div className={`carousel-dot ${setupStep === 3 ? 'active' : ''}`}></div>
                </div>
              </div>
            </div>

            {/* CAROUSEL STEP 2: NAME */}
            <div className="slider-card" style={{ padding: '32px 24px' }}>
              <div className="quick-entry-view" style={{maxWidth: '400px', margin: '0 auto'}}>
                <h2 style={{margin: '0 0 8px 0', fontSize: '20px', color: '#0f172a'}}>Basic Details</h2>
                <p style={{fontSize: '14px', color: '#64748b', marginBottom: '24px'}}>The name that will appear on invoices and reports.</p>
                
                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <input ref={nameInputRef} type="text" className="form-input" name="itemName" value={formData.itemName} onChange={handleChange} placeholder={formData.itemType === 'SERVICE' ? "Enter service name (e.g. Website Maintenance)" : "Enter item name (e.g. Dell Latitude Laptop)"} style={{padding: '12px 16px', fontSize: '16px', width: '100%', boxSizing: 'border-box'}} />
                </div>

                <div style={{display: 'flex', gap: '12px', marginTop: '24px'}}>
                  <button className="cancel-party-btn" onClick={() => setSetupStep(1)} style={{flex: 1, padding: '12px', background: 'transparent', border: '1px solid #e2e8f0', borderRadius: '6px', cursor: 'pointer', fontWeight: '500'}}>◀ Previous</button>
                  <button className="btn-primary" onClick={() => setSetupStep(3)} disabled={!formData.itemName} style={{flex: 2, padding: '12px', background: formData.itemName ? '#2563eb' : '#94a3b8', color: 'white', border: 'none', borderRadius: '6px', cursor: formData.itemName ? 'pointer' : 'not-allowed', fontWeight: '500'}}>Next ▶</button>
                </div>

                <div className="carousel-dots">
                  <div className={`carousel-dot ${setupStep === 1 ? 'active' : ''}`}></div>
                  <div className={`carousel-dot ${setupStep === 2 ? 'active' : ''}`}></div>
                  <div className={`carousel-dot ${setupStep === 3 ? 'active' : ''}`}></div>
                </div>
              </div>
            </div>

            {/* CAROUSEL STEP 3: PRICING */}
            <div className="slider-card" style={{ padding: '32px 24px' }}>
              <div className="quick-entry-view" style={{maxWidth: '400px', margin: '0 auto'}}>
                <h2 style={{margin: '0 0 8px 0', fontSize: '20px', color: '#0f172a'}}>Pricing</h2>
                <p style={{fontSize: '14px', color: '#64748b', marginBottom: '24px'}}>Set the default selling price for {formData.itemName || 'this item'}.</p>
                
                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label className="form-label" style={{display: 'block', marginBottom: '6px', fontSize: '13px', fontWeight: '600'}}>Selling Price</label>
                  <input ref={priceInputRef} type="number" className="form-input" name="sellingPrice" value={formData.sellingPrice} onChange={handleChange} onKeyDown={(e) => { if(e.key === 'Enter') handleCreateItem(); }} placeholder="₹ 0.00" style={{padding: '12px 16px', fontSize: '16px', width: '100%', boxSizing: 'border-box'}} />
                </div>

                <div style={{display: 'flex', gap: '12px', marginTop: '24px'}}>
                  <button className="cancel-party-btn" onClick={() => setSetupStep(2)} style={{flex: 1, padding: '12px', background: 'transparent', border: '1px solid #e2e8f0', borderRadius: '6px', cursor: 'pointer', fontWeight: '500'}}>◀ Previous</button>
                  <button className="btn-primary" onClick={handleCreateItem} style={{flex: 2, padding: '12px', background: '#2563eb', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '500'}}>Create Item</button>
                </div>
                <div style={{textAlign: 'center', marginTop: '16px'}}>
                  <span style={{fontSize: '13px', color: '#64748b', cursor: 'pointer', textDecoration: 'underline'}} onClick={handleCreateItem}>Skip pricing for now</span>
                </div>

                <div className="carousel-dots">
                  <div className={`carousel-dot ${setupStep === 1 ? 'active' : ''}`}></div>
                  <div className={`carousel-dot ${setupStep === 2 ? 'active' : ''}`}></div>
                  <div className={`carousel-dot ${setupStep === 3 ? 'active' : ''}`}></div>
                </div>
              </div>
            </div>

          </div>
        ) : (
          <div className="advanced-entry-view" style={{ animation: 'fadeIn 0.3s ease' }}>
            
            <div className="advanced-tabs-nav" style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '12px', marginBottom: '24px', borderBottom: '1px solid #e2e8f0', padding: '0 4px 12px 4px' }}>
              <button className={`advanced-tab-btn ${activeTab === 'basic' ? 'active' : ''}`} onClick={() => setActiveTab('basic')} style={{ whiteSpace: 'nowrap', padding: '8px 16px', background: activeTab === 'basic' ? 'white' : 'transparent', border: activeTab === 'basic' ? '1px solid #e2e8f0' : 'none', borderRadius: '8px', cursor: 'pointer', color: activeTab === 'basic' ? '#0f172a' : '#64748b', fontWeight: activeTab === 'basic' ? '600' : '500', boxShadow: activeTab === 'basic' ? '0 1px 2px rgba(0,0,0,0.05)' : 'none' }}>Overview</button>
              <button className={`advanced-tab-btn ${activeTab === 'pricing' ? 'active' : ''}`} onClick={() => setActiveTab('pricing')} style={{ whiteSpace: 'nowrap', padding: '8px 16px', background: activeTab === 'pricing' ? 'white' : 'transparent', border: activeTab === 'pricing' ? '1px solid #e2e8f0' : 'none', borderRadius: '8px', cursor: 'pointer', color: activeTab === 'pricing' ? '#0f172a' : '#64748b', fontWeight: activeTab === 'pricing' ? '600' : '500' }}>Pricing</button>
              {formData.itemType !== 'SERVICE' && (
                <button className={`advanced-tab-btn ${activeTab === 'inventory' ? 'active' : ''}`} onClick={() => setActiveTab('inventory')} style={{ whiteSpace: 'nowrap', padding: '8px 16px', background: activeTab === 'inventory' ? 'white' : 'transparent', border: activeTab === 'inventory' ? '1px solid #e2e8f0' : 'none', borderRadius: '8px', cursor: 'pointer', color: activeTab === 'inventory' ? '#0f172a' : '#64748b', fontWeight: activeTab === 'inventory' ? '600' : '500' }}>Inventory</button>
              )}
              <button className={`advanced-tab-btn ${activeTab === 'tax' ? 'active' : ''}`} onClick={() => setActiveTab('tax')} style={{ whiteSpace: 'nowrap', padding: '8px 16px', background: activeTab === 'tax' ? 'white' : 'transparent', border: activeTab === 'tax' ? '1px solid #e2e8f0' : 'none', borderRadius: '8px', cursor: 'pointer', color: activeTab === 'tax' ? '#0f172a' : '#64748b', fontWeight: activeTab === 'tax' ? '600' : '500' }}>Tax</button>
              <button className={`advanced-tab-btn ${activeTab === 'media' ? 'active' : ''}`} onClick={() => setActiveTab('media')} style={{ whiteSpace: 'nowrap', padding: '8px 16px', background: activeTab === 'media' ? 'white' : 'transparent', border: activeTab === 'media' ? '1px solid #e2e8f0' : 'none', borderRadius: '8px', cursor: 'pointer', color: activeTab === 'media' ? '#0f172a' : '#64748b', fontWeight: activeTab === 'media' ? '600' : '500' }}>Media</button>
              <button className={`advanced-tab-btn ${activeTab === 'history' ? 'active' : ''}`} onClick={() => setActiveTab('history')} style={{ whiteSpace: 'nowrap', padding: '8px 16px', background: activeTab === 'history' ? 'white' : 'transparent', border: activeTab === 'history' ? '1px solid #e2e8f0' : 'none', borderRadius: '8px', cursor: 'pointer', color: activeTab === 'history' ? '#0f172a' : '#64748b', fontWeight: activeTab === 'history' ? '600' : '500' }}>History</button>
            </div>

            {activeTab === 'basic' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                
                {/* Dynamic Readiness Panel */}
                <div style={{ background: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                  <div onClick={() => setIsReadinessOpen(!isReadinessOpen)} style={{ padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{ background: totalScore === 100 ? '#10b981' : '#f59e0b', color: 'white', padding: '4px 8px', borderRadius: '4px', fontSize: '13px', fontWeight: 'bold' }}>
                        {totalScore}%
                      </div>
                      <span style={{ fontSize: '14px', fontWeight: '600', color: '#0f172a' }}>Item Ready</span>
                    </div>
                    {isReadinessOpen ? <ChevronUp size={16} color="#64748b" /> : <ChevronDown size={16} color="#64748b" />}
                  </div>
                  
                  <div className={`expandable-content ${isReadinessOpen ? 'expanded' : ''}`}>
                    <div className="expandable-inner">
                      <div style={{ padding: '0 16px 16px 16px', borderTop: '1px solid #e2e8f0', paddingTop: '16px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
                        
                        <div className="readiness-module">
                          <div className="readiness-header"><span>Basic Info</span><span>{scores.basic}%</span></div>
                          <div className="readiness-track"><div className="readiness-fill" style={{width: `${scores.basic}%`, background: scores.basic === 100 ? '#10b981' : '#3b82f6'}}></div></div>
                        </div>

                        <div className="readiness-module">
                          <div className="readiness-header"><span>Pricing</span><span>{scores.pricing}%</span></div>
                          <div className="readiness-track"><div className="readiness-fill" style={{width: `${scores.pricing}%`, background: scores.pricing === 100 ? '#10b981' : '#f59e0b'}}></div></div>
                        </div>

                        {formData.itemType !== 'SERVICE' && (
                          <div className="readiness-module">
                            <div className="readiness-header"><span>Inventory</span><span>{scores.inventory}%</span></div>
                            <div className="readiness-track"><div className="readiness-fill" style={{width: `${scores.inventory}%`, background: scores.inventory === 100 ? '#10b981' : '#ef4444'}}></div></div>
                          </div>
                        )}

                        <div className="readiness-module">
                          <div className="readiness-header"><span>Tax Settings</span><span>{scores.tax}%</span></div>
                          <div className="readiness-track"><div className="readiness-fill" style={{width: `${scores.tax}%`, background: scores.tax === 100 ? '#10b981' : '#ef4444'}}></div></div>
                        </div>

                      </div>
                    </div>
                  </div>
                </div>

                <div className="basic-fields">
                  <div className="form-group" style={{marginBottom: '16px'}}>
                    <label className="form-label" style={{display: 'block', marginBottom: '6px'}}>{formData.itemType === 'SERVICE' ? 'Service Name' : 'Item Name'} <span className="req">*</span></label>
                    <input type="text" className="form-input" name="itemName" value={formData.itemName} onChange={handleChange} placeholder={formData.itemType === 'SERVICE' ? "Enter service name" : "Enter item name"} style={{width: '100%', boxSizing: 'border-box'}} />
                  </div>

                  <div className="form-grid">
                    <div className="form-group">
                      <label className="form-label" style={{display: 'block', marginBottom: '6px'}}>Item Code (Auto)</label>
                      <input type="text" className="form-input" disabled value="ITEM000125" style={{width: '100%', boxSizing: 'border-box'}} />
                    </div>
                    <div className="form-group">
                      <label className="form-label" style={{display: 'block', marginBottom: '6px'}}>SKU</label>
                      <input type="text" className="form-input" name="sku" value={formData.sku} onChange={handleChange} placeholder="Enter SKU" style={{width: '100%', boxSizing: 'border-box'}} />
                    </div>
                  </div>

                  <div className="form-grid">
                    <div className="form-group">
                      <label className="form-label" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px'}}>
                        <span>Category</span>
                        <span className="inline-add-link">+ Add</span>
                      </label>
                      <SearchableSelect 
                        value={formData.category} 
                        onChange={(v) => { setFormData(p => ({...p, category: v})); setIsDirty(true); }}
                        options={categoryOptions}
                        placeholder="Search category..."
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px'}}>
                        <span>Brand</span>
                        <span className="inline-add-link">+ Add</span>
                      </label>
                      <SearchableSelect 
                        value={formData.brand} 
                        onChange={(v) => { setFormData(p => ({...p, brand: v})); setIsDirty(true); }}
                        options={brandOptions}
                        placeholder="Search brand..."
                      />
                    </div>
                  </div>

                  <div className="form-grid">
                    <div className="form-group">
                      <label className="form-label" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px'}}>
                        <span>UOM <span className="req">*</span></span>
                        <span className="inline-add-link">+ Add</span>
                      </label>
                      <SearchableSelect 
                        value={formData.uom} 
                        onChange={(v) => { setFormData(p => ({...p, uom: v})); setIsDirty(true); }}
                        options={uomOptions}
                        placeholder="Select UOM"
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label" style={{display: 'block', marginBottom: '6px'}}>Barcode</label>
                      <input type="text" className="form-input" name="barcode" value={formData.barcode} onChange={handleChange} placeholder="Enter barcode" style={{width: '100%', boxSizing: 'border-box'}} />
                    </div>
                  </div>

                  <div className="form-group" style={{marginBottom: '24px'}}>
                    <label className="form-label" style={{display: 'block', marginBottom: '6px'}}>Description</label>
                    <textarea className="form-input" name="description" value={formData.description} onChange={handleChange} placeholder="Enter description about this item..." rows={3} style={{width: '100%', boxSizing: 'border-box'}}></textarea>
                  </div>
                  
                  <h3 className="section-title" style={{ marginTop: '32px', marginBottom: '16px', fontSize: '15px', fontWeight: '600', color: '#0f172a', borderBottom: '1px solid #e2e8f0', paddingBottom: '8px' }}>ERP Capabilities</h3>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    
                    {/* Capability: Inventory */}
                    {formData.itemType !== 'SERVICE' && (
                      <div className="capability-card">
                        <div className="capability-header">
                          <div style={{ display: 'flex' }}>
                            <div className="capability-icon-wrap"><FileBox size={18} /></div>
                            <div>
                              <h4 style={{ margin: '0 0 4px 0', fontSize: '14px', color: '#0f172a' }}>Inventory Tracking</h4>
                              <p style={{ margin: 0, fontSize: '13px', color: '#64748b' }}>Track stock, warehouse movements and reorder alerts.</p>
                            </div>
                          </div>
                          {!formData.trackInventory ? (
                            <button className="btn-action" style={{ padding: '6px 12px', background: 'white', border: '1px solid #e2e8f0', borderRadius: '6px', fontSize: '12px', fontWeight: '600', cursor: 'pointer' }} onClick={() => setFormData(p => ({...p, trackInventory: true}))}>Enable</button>
                          ) : (
                            <button className="btn-action" style={{ padding: '6px 12px', background: '#eff6ff', color: '#3b82f6', border: 'none', borderRadius: '6px', fontSize: '12px', fontWeight: '600', cursor: 'pointer' }} onClick={() => setFormData(p => ({...p, trackInventory: false}))}>Enabled</button>
                          )}
                        </div>
                        <div className={`expandable-content ${formData.trackInventory ? 'expanded' : ''}`}>
                          <div className="expandable-inner">
                            <div className="capability-content">
                              <div style={{ display: 'flex', gap: '16px' }}>
                                <div className="form-group" style={{ flex: 1 }}>
                                  <label className="form-label" style={{display: 'block', marginBottom: '6px', fontSize: '12px'}}>Opening Stock</label>
                                  <input type="number" className="form-input" placeholder="0" style={{width: '100%', boxSizing: 'border-box', padding: '8px 12px'}} />
                                </div>
                                <div className="form-group" style={{ flex: 1 }}>
                                  <label className="form-label" style={{display: 'block', marginBottom: '6px', fontSize: '12px'}}>Reorder Level</label>
                                  <input type="number" className="form-input" placeholder="Optional" style={{width: '100%', boxSizing: 'border-box', padding: '8px 12px'}} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Capability: Tax */}
                    <div className="capability-card">
                      <div className="capability-header">
                        <div style={{ display: 'flex' }}>
                          <div className="capability-icon-wrap"><Barcode size={18} /></div>
                          <div>
                            <h4 style={{ margin: '0 0 4px 0', fontSize: '14px', color: '#0f172a' }}>Tax Configuration</h4>
                            <p style={{ margin: 0, fontSize: '13px', color: '#64748b' }}>Calculate GST automatically on invoices.</p>
                          </div>
                        </div>
                        {!formData.addTax ? (
                          <button className="btn-action" style={{ padding: '6px 12px', background: 'white', border: '1px solid #e2e8f0', borderRadius: '6px', fontSize: '12px', fontWeight: '600', cursor: 'pointer' }} onClick={() => setFormData(p => ({...p, addTax: true}))}>Enable</button>
                        ) : (
                          <button className="btn-action" style={{ padding: '6px 12px', background: '#eff6ff', color: '#3b82f6', border: 'none', borderRadius: '6px', fontSize: '12px', fontWeight: '600', cursor: 'pointer' }} onClick={() => setFormData(p => ({...p, addTax: false}))}>Enabled</button>
                        )}
                      </div>
                      <div className={`expandable-content ${formData.addTax ? 'expanded' : ''}`}>
                        <div className="expandable-inner">
                          <div className="capability-content">
                            <div style={{ display: 'flex', gap: '16px' }}>
                              <div className="form-group" style={{ flex: 1 }}>
                                <label className="form-label" style={{display: 'block', marginBottom: '6px', fontSize: '12px'}}>HSN/SAC Code</label>
                                <input type="text" className="form-input" placeholder="Search HSN" style={{width: '100%', boxSizing: 'border-box', padding: '8px 12px'}} />
                              </div>
                              <div className="form-group" style={{ flex: 1 }}>
                                <label className="form-label" style={{display: 'block', marginBottom: '6px', fontSize: '12px'}}>GST Rate</label>
                                <select className="form-input" style={{width: '100%', boxSizing: 'border-box', padding: '8px 12px'}}>
                                  <option>Exempt</option>
                                  <option>5%</option>
                                  <option>12%</option>
                                  <option>18%</option>
                                  <option>28%</option>
                                </select>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Capability: Media */}
                    <div className="capability-card">
                      <div className="capability-header">
                        <div style={{ display: 'flex' }}>
                          <div className="capability-icon-wrap"><ImageIcon size={18} /></div>
                          <div>
                            <h4 style={{ margin: '0 0 4px 0', fontSize: '14px', color: '#0f172a' }}>Media Assets</h4>
                            <p style={{ margin: 0, fontSize: '13px', color: '#64748b' }}>Attach product images, manuals and certificates.</p>
                          </div>
                        </div>
                        <button className="btn-action" style={{ padding: '6px 12px', background: 'white', border: '1px solid #e2e8f0', borderRadius: '6px', fontSize: '12px', fontWeight: '600', cursor: 'pointer' }} onClick={() => setActiveTab('media')}>View</button>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            )}
            
            {activeTab === 'history' && (
              <div style={{ padding: '24px 0' }}>
                <h3 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '24px' }}>Timeline</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  {formData.history.map((h, i) => (
                    <div key={i} style={{ display: 'flex', gap: '16px' }}>
                      <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#eff6ff', color: '#3b82f6', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <Clock size={16} />
                      </div>
                      <div>
                        <p style={{ margin: '0 0 4px 0', fontWeight: '600', color: '#0f172a', fontSize: '14px' }}>{h.action}</p>
                        <p style={{ margin: 0, fontSize: '13px', color: '#64748b' }}>{h.date} at {h.time} by {h.user}</p>
                      </div>
                    </div>
                  ))}
                  {formData.history.length === 0 && (
                    <p style={{ color: '#94a3b8', fontSize: '14px' }}>No history recorded yet.</p>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'media' && (
              <div style={{ padding: '16px 0' }}>
                <div className="media-dropzone">
                  <UploadCloud size={48} color="#94a3b8" style={{ margin: '0 auto 16px auto' }} />
                  <h3 style={{ margin: '0 0 8px 0', color: '#0f172a', fontSize: '16px' }}>Drag & Drop files here</h3>
                  <p style={{ margin: '0 0 16px 0', color: '#64748b', fontSize: '14px' }}>or click to browse from your computer</p>
                  <p style={{ margin: '0', color: '#94a3b8', fontSize: '12px', fontWeight: '500' }}>Supported: PNG, JPEG, WEBP, PDF, Video</p>
                </div>
              </div>
            )}

            {activeTab !== 'basic' && activeTab !== 'history' && activeTab !== 'media' && (
              <div style={{ padding: '40px 0', textAlign: 'center', color: '#64748b' }}>
                <Settings size={32} style={{opacity: 0.5, marginBottom: '16px'}}/>
                <p>The {activeTab} tab configuration will appear here.</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* STICKY FOOTER */}
      {drawerMode !== 'CREATE_QUICK' && (
        <div className="drawer-footer-sticky" style={{ padding: '16px 24px', flexShrink: 0, background: 'white', borderTop: '1px solid #e2e8f0', display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: 'auto' }}>
          <button className="cancel-party-btn" onClick={() => { onSave?.(formData); setIsDirty(false); }} style={{padding: '10px 20px', background: 'white', border: '1px solid #e2e8f0', borderRadius: '6px', cursor: 'pointer', fontWeight: '500', color: '#475569'}}>Save Draft</button>
          <button className="cancel-party-btn" style={{borderColor: '#2563eb', color: '#2563eb', background: '#eff6ff', padding: '10px 20px', borderRadius: '6px', cursor: 'pointer', fontWeight: '500'}} onClick={() => { onSave?.(formData); setFormData({itemName: "", sku: "", sellingPrice: "", costPrice: "", trackInventory: false, addTax: false, addPricing: false, uploadImage: false, uploadDocs: false, brand: "", itemType: "", category: "", uom: "", barcode: "", description: "", history: []}); setDrawerMode('CREATE_QUICK'); setSetupStep(1); setIsDirty(false); }}>Save & Add Another</button>
          <button className="btn-primary" onClick={handleSaveFull} style={{padding: '10px 20px', background: '#2563eb', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '500'}}>Save Changes</button>
        </div>
      )}

    </aside>
  );
}

export default ItemDrawer;

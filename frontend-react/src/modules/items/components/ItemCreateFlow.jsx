import React, { useState, useEffect } from 'react';
import { predictionRepository } from '../../../platform/repositories/MockPredictionRepository';
import SmartDropdown from './SmartDropdown';
import { Plus, CheckCircle2, AlertCircle, RefreshCw, X, Mic, Save } from 'lucide-react';

const RingChip = ({ value, confidence }) => {
  const getRingColor = (c) => {
    if (c >= 0.95) return '#22c55e'; // green
    if (c >= 0.80) return '#eab308'; // yellow
    if (c >= 0.60) return '#f97316'; // orange
    return '#ef4444'; // red
  };
  
  const isSolid = confidence >= 0.95;
  
  return (
    <div style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: '4px',
      fontSize: '12px',
      color: '#374151'
    }}>
      <div style={{
        width: '10px',
        height: '10px',
        borderRadius: '50%',
        border: `2px solid ${getRingColor(confidence)}`,
        background: isSolid ? getRingColor(confidence) : 'transparent'
      }} />
      <span>{Math.round(confidence * 100)}%</span>
      <span>{value}</span>
    </div>
  );
};

export default function ItemCreateFlow({ onSave, onClose }) {
  const [entryMode, setEntryMode] = useState('item'); 
  const [name, setName] = useState("");
  const [sellingPrice, setSellingPrice] = useState("");
  const [costPrice, setCostPrice] = useState("");
  const [mrp, setMrp] = useState("");
  
  const [predictions, setPredictions] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  
  const [selectedCat, setSelectedCat] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("");
  const [sku, setSku] = useState("");
  
  const [advancedFields, setAdvancedFields] = useState([
    { key: 'Warranty', value: '' },
    { key: 'Color', value: '' },
    { key: 'Weight', value: '' }
  ]);
  
  const [showQuickSavePopup, setShowQuickSavePopup] = useState(false);

  useEffect(() => {
    let isMounted = true;
    if (name.length > 2) {
      const delay = setTimeout(async () => {
        const res = await predictionRepository.predict(name, {});
        if (isMounted && res) {
          setPredictions(res);
          setAnalysis(res.analysis);
          
          if (res.categories?.length > 0) setSelectedCat(res.categories[0].value);
          if (res.brands?.length > 0) setSelectedBrand(res.brands[0].value);
          if (res.suggestedSku) setSku(res.suggestedSku);
        }
      }, 300);
      return () => clearTimeout(delay);
    } else {
      setPredictions(null);
      setAnalysis(null);
    }
  }, [name]);

  const confirmQuickSave = () => {
    setShowQuickSavePopup(false);
    onSave({ name, sellingPrice, type: 'quick' });
  };

  const sp = parseFloat(sellingPrice) || 0;
  const cp = parseFloat(costPrice) || 0;
  const showCalc = sp > 0 && cp > 0;
  const margin = showCalc ? (((sp - cp) / sp) * 100).toFixed(1) : 0;
  const profit = showCalc ? (sp - cp).toFixed(2) : 0;

  // Compute status
  let status = "Very Quick (Name + Price only)";
  if (name && sellingPrice && selectedCat && selectedBrand && sku) {
    status = "Quick Item (Name + Price + Category + Brand + SKU)";
  }
  if (name && sellingPrice && selectedCat && selectedBrand && sku && cp > 0) {
    status = "Complete (All fields filled)";
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', fontFamily: 'Inter, sans-serif' }}>
      
      {/* MODULE TOGGLE BAR */}
      <div style={{ padding: '12px 24px', background: 'linear-gradient(90deg, #f8fafc 0%, #f1f5f9 100%)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #e2e8f0', fontSize: '13px', color: '#475569', boxShadow: 'inset 0 -1px 0 rgba(0,0,0,0.05)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontWeight: '500', color: '#334155' }}>Item Entry Module</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ color: entryMode === 'item' ? '#0f172a' : '#94a3b8', fontWeight: entryMode === 'item' ? '600' : '400' }}>Item</span>
          <div 
            onClick={() => setEntryMode(entryMode === 'item' ? 'service' : 'item')}
            style={{ width: '36px', height: '20px', background: entryMode === 'item' ? '#3b82f6' : '#94a3b8', borderRadius: '10px', position: 'relative', cursor: 'pointer', transition: 'all 0.3s ease' }}
          >
            <div style={{ width: '16px', height: '16px', background: 'white', borderRadius: '50%', position: 'absolute', top: '2px', left: entryMode === 'item' ? '2px' : '18px', boxShadow: '0 1px 2px rgba(0,0,0,0.2)', transition: 'all 0.3s ease' }} />
          </div>
          <span style={{ color: entryMode === 'service' ? '#0f172a' : '#94a3b8', fontWeight: entryMode === 'service' ? '600' : '400' }}>Service</span>
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '20px 24px' }}>
        
        {/* Name Input - Compact & Modern */}
        <div style={{ position: 'relative', marginBottom: '16px' }}>
          <label style={{ display: 'block', fontSize: '13px', color: '#64748b', marginBottom: '6px', fontWeight: '500' }}>What are you adding today?</label>
          <div style={{ position: 'relative' }}>
            <input 
              type="text" 
              placeholder="e.g. Dell Latitude 5450" 
              value={name}
              onChange={e => setName(e.target.value)}
              style={{ width: '100%', fontSize: '16px', padding: '12px 16px 12px 16px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none', boxSizing: 'border-box', boxShadow: '0 1px 2px rgba(0,0,0,0.02)', transition: 'border-color 0.2s', focus: { borderColor: '#3b82f6' } }}
            />
            <Mic size={18} color="#94a3b8" style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer' }} />
          </div>
        </div>

        {/* Similar Item Alert / Exact Match */}
        {analysis?.hasMatches && (
          <div style={{ background: '#fffbeb', border: '1px solid #fcd34d', borderRadius: '8px', padding: '16px', marginBottom: '24px' }}>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
              <AlertCircle color="#d97706" size={20} style={{ flexShrink: 0 }} />
              <div style={{ width: '100%' }}>
                <h4 style={{ margin: '0 0 8px 0', color: '#92400e', fontSize: '14px', fontWeight: '600' }}>
                  {analysis.exactMatches.length > 0 ? "⚠ Similar item exists" : "⚠ Similar items found"}
                </h4>
                
                {analysis.exactMatches.length > 0 ? (
                  <div>
                    <div style={{ color: '#92400e', fontSize: '13px', marginBottom: '12px' }}>
                      <strong>{analysis.exactMatches[0].item.item_name}</strong><br/>
                      Current stock: {analysis.exactMatches[0].item.current_stock || 0} PCS
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button style={{ background: '#d97706', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '4px', fontSize: '12px', cursor: 'pointer' }}>Add Quantity</button>
                      <button style={{ background: 'white', color: '#d97706', border: '1px solid #d97706', padding: '6px 12px', borderRadius: '4px', fontSize: '12px', cursor: 'pointer' }}>Create Variant</button>
                    </div>
                  </div>
                ) : (
                  <div>
                    <p style={{ color: '#92400e', fontSize: '13px', margin: '0 0 8px 0' }}>Did you mean:</p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '12px' }}>
                      {analysis.highMatches.slice(0,2).map((m, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#92400e' }}>
                           <RingChip value={m.item.item_name} confidence={m.confidence / 100} />
                        </div>
                      ))}
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button style={{ background: '#d97706', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '4px', fontSize: '12px', cursor: 'pointer' }}>Add Stock</button>
                      <button style={{ background: 'white', color: '#d97706', border: '1px solid #d97706', padding: '6px 12px', borderRadius: '4px', fontSize: '12px', cursor: 'pointer' }}>Create New</button>
                      <button style={{ background: 'transparent', color: '#92400e', border: 'none', padding: '6px 12px', fontSize: '12px', cursor: 'pointer', textDecoration: 'underline' }}>View All</button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
        
        {/* Chips for New Item Creation */}
        {analysis?.shouldCreateNew && predictions && (
           <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', marginBottom: '24px', padding: '12px', background: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
             {predictions.brands[0] && <RingChip value={predictions.brands[0].value} confidence={predictions.brands[0].confidence} />}
             {predictions.categories[0] && <RingChip value={predictions.categories[0].value} confidence={predictions.categories[0].confidence} />}
             {predictions.uoms[0] && <RingChip value={predictions.uoms[0].value} confidence={predictions.uoms[0].confidence} />}
             {predictions.gsts[0] && <RingChip value={predictions.gsts[0].value} confidence={predictions.gsts[0].confidence} />}
           </div>
        )}

        {/* Selling Price & Quick Save */}
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center', marginBottom: '24px' }}>
          <div style={{ position: 'relative', width: '300px' }}>
            <span style={{ position: 'absolute', left: '12px', top: '12px', color: '#64748b' }}>₹</span>
            <input 
              type="number" 
              placeholder="Selling Price" 
              value={sellingPrice}
              onChange={e => setSellingPrice(e.target.value)}
              style={{ width: '100%', fontSize: '16px', padding: '12px 12px 12px 28px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none' }}
            />
          </div>
          <button 
            onClick={() => setShowQuickSavePopup(true)}
            disabled={!name || !sellingPrice}
            style={{ padding: '12px 24px', background: 'white', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '14px', fontWeight: '500', cursor: (!name || !sellingPrice) ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
          >
            <Save size={16} /> Very Quick Save
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', margin: '32px 0' }}>
          <div style={{ flex: 1, height: '1px', background: '#e2e8f0' }}></div>
          <span style={{ fontSize: '12px', color: '#94a3b8', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '1px' }}>OR CONTINUE WITH DETAILS</span>
          <div style={{ flex: 1, height: '1px', background: '#e2e8f0' }}></div>
        </div>

        {/* Smart Dropdowns Row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '24px', marginBottom: '32px' }}>
          <SmartDropdown label="Category" options={predictions?.categories} value={selectedCat} onChange={setSelectedCat} />
          <SmartDropdown label="Brand" options={predictions?.brands} value={selectedBrand} onChange={setSelectedBrand} />
          
          <div>
            <label style={{ display: 'block', fontSize: '13px', color: '#64748b', marginBottom: '6px', fontWeight: '500' }}>SKU</label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <input type="text" value={sku} onChange={e => setSku(e.target.value)} style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid #cbd5e1', width: '250px' }} />
              {predictions?.suggestedSku && <span style={{ fontSize: '12px', color: '#64748b' }}>Series: [auto-selected] → Next: {predictions.suggestedSku}</span>}
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '32px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '13px', color: '#64748b', marginBottom: '6px', fontWeight: '500' }}>Cost Price</label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: '12px', top: '10px', color: '#64748b' }}>₹</span>
              <input type="number" value={costPrice} onChange={e => setCostPrice(e.target.value)} style={{ width: '100%', padding: '10px 12px 10px 28px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none' }} />
            </div>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '13px', color: '#64748b', marginBottom: '6px', fontWeight: '500' }}>MRP</label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: '12px', top: '10px', color: '#64748b' }}>₹</span>
              <input type="number" value={mrp} onChange={e => setMrp(e.target.value)} style={{ width: '100%', padding: '10px 12px 10px 28px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none' }} />
            </div>
          </div>
        </div>

        {showCalc && (
          <div style={{ marginBottom: '32px', padding: '12px 16px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', display: 'flex', gap: '24px', fontSize: '13px' }}>
            <span style={{ color: '#334155' }}>Margin: <strong>{margin}%</strong></span>
            <span style={{ color: '#334155' }}>Profit: <strong>₹{profit}</strong></span>
          </div>
        )}

        <div style={{ border: '1px dashed #cbd5e1', borderRadius: '8px', padding: '16px', marginBottom: '32px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <button 
              onClick={() => setAdvancedFields([...advancedFields, { key: '', value: '' }])}
              style={{ background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '13px', color: '#3b82f6', fontWeight: '500' }}
            >
              <Plus size={16} /> Add Advanced Field (like Shopify metafields)
            </button>
          </div>
          {advancedFields.map((field, index) => (
            <div key={index} style={{ display: 'flex', gap: '12px', marginBottom: '12px', alignItems: 'center' }}>
              <input 
                type="text" 
                placeholder="Field Name" 
                value={field.key}
                onChange={(e) => {
                  const newFields = [...advancedFields];
                  newFields[index].key = e.target.value;
                  setAdvancedFields(newFields);
                }}
                style={{ width: '150px', padding: '8px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', outline: 'none', fontSize: '13px' }}
              />
              <input 
                type="text" 
                placeholder="Value" 
                value={field.value}
                onChange={(e) => {
                  const newFields = [...advancedFields];
                  newFields[index].value = e.target.value;
                  setAdvancedFields(newFields);
                }}
                style={{ flex: 1, padding: '8px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', outline: 'none', fontSize: '13px' }}
              />
            </div>
          ))}
        </div>

        <div style={{ marginBottom: '32px' }}>
          <h4 style={{ fontSize: '13px', color: '#64748b', marginBottom: '12px', fontWeight: '500' }}>Status:</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '13px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: status.includes('Very Quick') ? '#0f172a' : '#94a3b8' }}>
              {status.includes('Very Quick') ? <CheckCircle2 size={16} color="#3b82f6" /> : <div style={{ width:'12px', height:'12px', borderRadius:'50%', border:'1px solid #cbd5e1', margin:'2px' }}/>}
              Very Quick (Name + Price only)
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: status.includes('Quick Item') ? '#0f172a' : '#94a3b8' }}>
              {status.includes('Quick Item') ? <CheckCircle2 size={16} color="#3b82f6" /> : <div style={{ width:'12px', height:'12px', borderRadius:'50%', border:'1px solid #cbd5e1', margin:'2px' }}/>}
              Quick Item (Name + Price + Category + Brand + SKU)
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: status.includes('Complete') ? '#0f172a' : '#94a3b8' }}>
              {status.includes('Complete') ? <CheckCircle2 size={16} color="#3b82f6" /> : <div style={{ width:'12px', height:'12px', borderRadius:'50%', border:'1px solid #cbd5e1', margin:'2px' }}/>}
              Complete (All fields filled)
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button style={{ padding: '12px 24px', background: 'white', border: '1px solid #cbd5e1', borderRadius: '8px', cursor: 'pointer', fontWeight: '500', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Save size={16} /> Save & Refresh
          </button>
          <button style={{ padding: '12px 24px', background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '8px', cursor: 'pointer', fontWeight: '500', color: '#0f172a' }}>
            Continue Filling
          </button>
          <button onClick={() => onSave({})} style={{ flex: 1, padding: '12px 24px', background: '#0f172a', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '500', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
            <CheckCircle2 size={16} /> Save Item
          </button>
        </div>

      </div>

      {showQuickSavePopup && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(15, 23, 42, 0.4)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: 'white', padding: '24px', borderRadius: '12px', width: '400px', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)' }}>
            <h3 style={{ margin: '0 0 8px 0', color: '#0f172a', fontSize: '18px' }}>Very Quick Save</h3>
            <p style={{ margin: '0 0 24px 0', color: '#64748b', fontSize: '14px', lineHeight: '1.5' }}>
              You are saving an item with only a Name and Selling Price. You can update category, brand, and stock later.
            </p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
              <button onClick={() => setShowQuickSavePopup(false)} style={{ padding: '8px 16px', background: 'white', border: '1px solid #cbd5e1', borderRadius: '6px', cursor: 'pointer', fontWeight: '500' }}>Continue Details</button>
              <button onClick={confirmQuickSave} style={{ padding: '8px 16px', background: '#2563eb', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '500' }}>OK, Save Now</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

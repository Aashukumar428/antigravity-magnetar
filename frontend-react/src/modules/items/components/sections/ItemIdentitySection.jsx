import React, { useEffect, useState } from "react";
import { Info } from "lucide-react";
import SmartEntityField from "../../../../components/SmartEntityField";
import SmartFieldKernel from "../../../../components/SmartFieldKernel";
import { entityRepository } from "../../../../platform/repositories/MockEntityRepository";

export default function ItemIdentitySection({ formData, handleChange, setFormData, setIsDirty, fieldIntelligence = {} }) {
  const [skuData, setSkuData] = useState({ lastSku: "-", nextSku: "-" });

  const activeSkuSeries = formData.skuSeries || fieldIntelligence.skuSeries?.suggestionValue;

  useEffect(() => {
    let isMounted = true;
    if (activeSkuSeries) {
      entityRepository.getSkuSequence(activeSkuSeries).then(res => {
        if (isMounted) setSkuData(res);
      });
    } else {
      setSkuData({ lastSku: "-", nextSku: "-" });
    }
    return () => { isMounted = false; };
  }, [activeSkuSeries]);

  return (
    <div className="basic-fields">
      <div className="form-group" style={{marginBottom: 'var(--space-md)'}}>
        <label className="form-label" style={{display: 'block', marginBottom: '6px'}}>{formData.itemType === 'SERVICE' ? 'Service Name' : 'Item Name'} <span className="req">*</span></label>
        <input type="text" className="form-input" name="itemName" value={formData.itemName} onChange={handleChange} placeholder={formData.itemType === 'SERVICE' ? "Enter service name" : "Enter item name"} style={{width: '100%', boxSizing: 'border-box'}} />
      </div>

      <div className="form-grid" style={{ gridTemplateColumns: '1fr 1fr 2fr' }}>
        <div className="form-group">
          <label className="form-label" style={{display: 'block', marginBottom: '6px', color: '#94a3b8'}}>Last SKU</label>
          <input type="text" className="form-input" disabled value={skuData.lastSku || "-"} style={{width: '100%', boxSizing: 'border-box', background: 'transparent', border: 'none', padding: 0, fontWeight: '500'}} />
        </div>
        <div className="form-group">
          <label className="form-label" style={{display: 'block', marginBottom: '6px', color: '#94a3b8'}}>Next SKU</label>
          <input type="text" className="form-input" disabled value={skuData.nextSku || "-"} style={{width: '100%', boxSizing: 'border-box', background: 'transparent', border: 'none', padding: 0, fontWeight: '600', color: '#0f172a'}} />
        </div>
        <div className="form-group">
          <label className="form-label" style={{display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '6px'}}>
            SKU Series
            <Info size={14} color="#94a3b8" title="Stock Keeping Unit: A unique identifier for each distinct product and service." style={{cursor: 'help'}} />
          </label>
          <SmartEntityField
            value={formData.skuSeries}
            onChange={(v) => { setFormData(p => ({...p, skuSeries: v})); setIsDirty(true); }}
            placeholder="Search or enter series..."
            entityName="SKU Series"
            onInlineCreate={(newVal) => {
              setFormData(p => ({...p, skuSeries: newVal}));
              setIsDirty(true);
            }}
          />
        </div>
        <div className="form-group">
          <label className="form-label" style={{display: 'block', marginBottom: '6px'}}>SKU Identifier</label>
          <input type="text" className="form-input" name="skuIdentifier" value={formData.skuIdentifier} onChange={handleChange} placeholder="e.g. 0157" style={{width: '100%', boxSizing: 'border-box'}} />
        </div>
      </div>

      <div className="form-grid">
        <div className="form-group">
          <label className="form-label" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px'}}>
            <span>Category</span>
          </label>
          <SmartFieldKernel
            value={formData.category}
            onChange={(v) => { setFormData(p => ({...p, category: v})); setIsDirty(true); }}
            placeholder={fieldIntelligence.category?.suggestionValue || "Search category..."}
            confidence={fieldIntelligence.category?.score}
            entityName="Category"
            onInlineCreate={(newVal) => {
              setFormData(p => ({...p, category: newVal}));
              setIsDirty(true);
            }}
          />
        </div>
        <div className="form-group">
          <label className="form-label" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px'}}>
            <span>Brand</span>
          </label>
          <SmartEntityField
            value={formData.brand}
            onChange={(v) => { setFormData(p => ({...p, brand: v})); setIsDirty(true); }}
            placeholder={fieldIntelligence.brand?.suggestionValue || "Search brand..."}
            confidence={fieldIntelligence.brand?.score}
            entityName="Brand"
            onInlineCreate={(newVal) => {
              setFormData(p => ({...p, brand: newVal}));
              setIsDirty(true);
            }}
          />
        </div>
      </div>

      <div className="form-grid">
        <div className="form-group">
          <label className="form-label" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px'}}>
            <span style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
              UOM <span className="req">*</span>
            </span>
          </label>
          <div className={fieldIntelligence.uom?.shouldPulse ? "certainty-pulse" : ""}>
            <SmartEntityField
              value={formData.uom}
              onChange={(v) => { setFormData(p => ({...p, uom: v})); setIsDirty(true); }}
              placeholder={fieldIntelligence.uom?.suggestionValue || "Select UOM"}
              confidence={fieldIntelligence.uom?.score}
              entityName="UOM"
              onInlineCreate={(newVal) => {
                setFormData(p => ({...p, uom: newVal}));
                setIsDirty(true);
              }}
            />
          </div>
        </div>
        <div className="form-group">
          <label className="form-label" style={{display: 'block', marginBottom: '6px'}}>Barcode</label>
          <input type="text" className="form-input" name="barcode" value={formData.barcode} onChange={handleChange} placeholder="Enter barcode" style={{width: '100%', boxSizing: 'border-box'}} />
        </div>
      </div>

      <div className="form-group" style={{marginBottom: 'var(--space-lg)'}}>
        <label className="form-label" style={{display: 'block', marginBottom: '6px'}}>Description</label>
        <textarea className="form-input" name="description" value={formData.description} onChange={handleChange} placeholder="Enter description about this item..." rows={3} style={{width: '100%', boxSizing: 'border-box'}}></textarea>
      </div>
    </div>
  );
}

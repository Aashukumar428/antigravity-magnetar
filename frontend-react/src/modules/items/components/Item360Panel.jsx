import { useState, useRef, useEffect } from "react";
import { Edit2, Copy, X, CheckCircle, AlertTriangle, XCircle, Plus, FileText, BarChart2, Package, Tag, Layers, Camera, ChevronLeft, LayoutGrid, ChevronRight } from "lucide-react";

function Item360Panel({ item, onClose, onEdit }) {
  const [activeTab, setActiveTab] = useState("overview");
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [currentGalleryIndex, setCurrentGalleryIndex] = useState(0);
  
  const tabsRef = useRef(null);
  const [leftFade, setLeftFade] = useState(0);
  const [rightFade, setRightFade] = useState(1);

  const handleTabsScroll = () => {
    if (tabsRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = tabsRef.current;
      const newLeftFade = Math.min(scrollLeft / 40, 1);
      const distanceToEnd = scrollWidth - clientWidth - scrollLeft;
      const newRightFade = Math.min(Math.max(distanceToEnd / 40, 0), 1);
      
      setLeftFade(newLeftFade);
      setRightFade(newRightFade);
    }
  };

  useEffect(() => {
    handleTabsScroll();
    window.addEventListener('resize', handleTabsScroll);
    return () => window.removeEventListener('resize', handleTabsScroll);
  }, [item]);

  if (!item) return null;

  // Mock images array if it doesn't exist, to demonstrate the UI
  const galleryImages = item.images && item.images.length > 0 ? item.images : [
    item.primary_image_url || '/placeholder.png',
    '/placeholder2.png',
    '/placeholder3.png',
    '/placeholder4.png',
    '/placeholder5.png',
    '/placeholder6.png'
  ];
  const hasMultipleImages = galleryImages.length > 1;

  const openGallery = () => {
    setIsGalleryOpen(true);
    setCurrentGalleryIndex(0);
  };

  const nextImage = (e) => {
    e.stopPropagation();
    setCurrentGalleryIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setCurrentGalleryIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  const renderStatusBadge = () => {
    switch (item.status) {
      case "ACTIVE":
        return <span className="item-status complete">Active</span>;
      case "LOW STOCK":
        return <span className="item-status progress">Low Stock</span>;
      case "OUT OF STOCK":
        return <span className="item-status pending">Out of Stock</span>;
      default:
        return <span className="item-status pending">{item.status}</span>;
    }
  };

  return (
    <aside className="item-360-panel">

      {/* DRAWER HEADER */}
      <div className="item-drawer-header">
        <div className="item-drawer-title-row" style={{ display: 'block', margin: 0, overflow: 'hidden', maxHeight: '56px', lineHeight: '28px' }}>
          <div className="title-right" style={{ float: 'right', display: 'flex', alignItems: 'center', gap: '12px', marginLeft: '12px', height: '28px' }}>
            {renderStatusBadge()}
            <div className="header-actions" style={{ display: 'flex', gap: '4px' }}>
              <button type="button" onClick={onEdit} aria-label="Edit item" style={{ background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer', padding: '4px' }}><Edit2 size={14} /></button>
              <button type="button" aria-label="Duplicate item" style={{ background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer', padding: '4px' }}><Copy size={14} /></button>
              <button type="button" onClick={onClose} aria-label="Close panel" style={{ background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer', padding: '4px' }}><X size={16} /></button>
            </div>
          </div>
          
          <h2 style={{ display: 'inline', margin: 0, fontSize: '20px', fontWeight: 600, color: 'white', wordBreak: 'break-word' }}>
            {item.item_name}
          </h2>
        </div>

        <div className="item-drawer-meta">
          <span><strong>SKU:</strong> {item.sku}</span>
          <span><strong>Code:</strong> {item.item_code}</span>
          <span className="type-badge-blue">{item.item_type === 'GOODS' ? 'Goods' : 'Service'}</span>
        </div>

        <div className="item-drawer-tabs-wrapper" style={{ '--left-fade': leftFade, '--right-fade': rightFade }}>
          <div className="item-drawer-tabs" ref={tabsRef} onScroll={handleTabsScroll}>
            <button className={activeTab === "overview" ? "active" : ""} onClick={() => setActiveTab("overview")}>Overview</button>
            <button className={activeTab === "pricing" ? "active" : ""} onClick={() => setActiveTab("pricing")}>Pricing</button>
            <button className={activeTab === "inventory" ? "active" : ""} onClick={() => setActiveTab("inventory")}>Inventory</button>
            <button className={activeTab === "analytics" ? "active" : ""} onClick={() => setActiveTab("analytics")}>Analytics</button>
            <button className={activeTab === "documents" ? "active" : ""} onClick={() => setActiveTab("documents")}>Documents</button>
            <button className={activeTab === "history" ? "active" : ""} onClick={() => setActiveTab("history")}>History</button>
          </div>
        </div>
      </div>

      {/* DRAWER CONTENT */}
      <div className="item-drawer-content">

        {activeTab === "overview" && (
          <div className="tab-pane item-overview-pane">

            <div className="item-profile-compact">
              <div className="item-profile-img-container">
                <div className="image-gallery-wrapper" onClick={hasMultipleImages ? openGallery : undefined} style={{ cursor: hasMultipleImages ? 'pointer' : 'default' }}>
                  {item.primary_image_url ? (
                    <img src={`http://localhost:5000${item.primary_image_url}`} alt={item.item_name} className="main-image" />
                  ) : item.item_name.includes("Basketball") ? (
                    <div className="fallback-img" style={{ background: '#ea580c' }}>🏀</div>
                  ) : item.item_name.includes("Football") ? (
                    <div className="fallback-img" style={{ background: '#eab308' }}>⚽</div>
                  ) : item.item_name.includes("Racket") ? (
                    <div className="fallback-img" style={{ background: '#94a3b8' }}>🏸</div>
                  ) : item.item_name.includes("Bat") ? (
                    <div className="fallback-img" style={{ background: '#3b82f6' }}>🏏</div>
                  ) : item.item_name.includes("Tennis") ? (
                    <div className="fallback-img" style={{ background: '#22c55e' }}>🎾</div>
                  ) : item.item_name.includes("Service") ? (
                    <div className="fallback-img" style={{ background: '#f8fafc', color: '#000' }}>👨‍🔧</div>
                  ) : (
                    <div className="fallback-img" style={{ background: '#e2e8f0', color: '#64748b' }}>{item.item_name.charAt(0)}</div>
                  )}

                  {hasMultipleImages && (
                    <div className="gallery-badge-count">
                      {galleryImages.length}+
                    </div>
                  )}
                </div>
                
                {hasMultipleImages && (
                  <button className="view-all-images-link" onClick={openGallery}>
                    View All Images
                  </button>
                )}
              </div>

              <div className="item-profile-details">
                <div className="profile-detail">
                  <label>Category</label>
                  <p>{item.category_name}</p>
                </div>
                <div className="profile-detail">
                  <label>Brand</label>
                  <p>{item.brand_name || '-'}</p>
                </div>
                <div className="profile-detail">
                  <label>UOM</label>
                  <p>{item.unit_short_name}</p>
                </div>
                <div className="profile-detail">
                  <label>HSN Code</label>
                  <p>{item.hsn_code}</p>
                </div>
                <div className="profile-detail">
                  <label>GST Rate</label>
                  <p>{item.gst_rate_override}%</p>
                </div>
              </div>
            </div>

            <div className="item-desc-section">
              <label>Description</label>
              <p>{item.description || "High quality product suitable for professional and general use."}</p>
            </div>

            {item.item_type === 'GOODS' && (
              <>
                <div className="drawer-section">
                  <div className="section-header">
                    <h4>Stock Summary <span>(All Warehouses)</span></h4>
                  </div>

                  <div className="stock-cards-row">
                    <div className="stock-card current">
                      <label>Current Stock</label>
                      <h3>{item.current_stock} {item.unit_short_name}</h3>
                    </div>
                    <div className="stock-card reserved">
                      <label>Reserved Stock</label>
                      <h3>{item.reserved_stock} {item.unit_short_name}</h3>
                    </div>
                    <div className="stock-card available">
                      <label>Available Stock</label>
                      <h3>{item.available_stock} {item.unit_short_name}</h3>
                    </div>
                  </div>

                  <div className="stock-meta-row">
                    <div className="meta-box">
                      <label>Reorder Level</label>
                      <p>{item.reorder_level} {item.unit_short_name}</p>
                    </div>
                    <div className="meta-box">
                      <label>Minimum Stock</label>
                      <p>{item.minimum_stock} {item.unit_short_name}</p>
                    </div>
                    <div className="meta-box">
                      <label>Inventory Value</label>
                      <p>₹{(item.current_stock * item.avg_cost_price).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</p>
                    </div>
                  </div>
                </div>

                <div className="drawer-section">
                  <div className="section-header">
                    <h4>Warehouse Wise Stock</h4>
                  </div>
                  <table className="compact-table">
                    <thead>
                      <tr>
                        <th>Warehouse</th>
                        <th>Current</th>
                        <th>Reserved</th>
                        <th>Available</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Main Warehouse</td>
                        <td>100 {item.unit_short_name}</td>
                        <td>20 {item.unit_short_name}</td>
                        <td>80 {item.unit_short_name}</td>
                      </tr>
                      <tr>
                        <td>Store Warehouse</td>
                        <td>30 {item.unit_short_name}</td>
                        <td>5 {item.unit_short_name}</td>
                        <td>25 {item.unit_short_name}</td>
                      </tr>
                      <tr>
                        <td>Branch Warehouse</td>
                        <td>20 {item.unit_short_name}</td>
                        <td>5 {item.unit_short_name}</td>
                        <td>15 {item.unit_short_name}</td>
                      </tr>
                    </tbody>
                  </table>
                  <a href="#" className="card-link">View all inventory details &rarr;</a>
                </div>

                <div className="drawer-section">
                  <div className="section-header">
                    <h4>Quick Actions</h4>
                  </div>
                  <div className="action-buttons-premium">
                    <button className="badge-btn badge-green"><Plus size={14} /> Add Stock</button>
                    <button className="badge-btn badge-orange"><Tag size={14} /> Price Update</button>
                    <button className="badge-btn badge-blue"><FileText size={14} /> Print Label</button>
                    <button className="badge-btn badge-purple"><Layers size={14} /> View Stock Ledger</button>
                    <button className="badge-btn badge-yellow"><BarChart2 size={14} /> Item Transactions</button>
                  </div>
                </div>
              </>
            )}

          </div>
        )}

        {activeTab === "documents" && (
          <div className="tab-pane media-pane">
            <div className="drawer-section">
              <div className="section-header">
                <h4>Item Media Engine</h4>
              </div>
              <p style={{ color: '#64748b', marginBottom: '16px', fontSize: '13px' }}>Upload images, PDFs, or videos. The first image automatically becomes the primary thumbnail.</p>
              <div className="upload-dropzone" style={{ border: '2px dashed #cbd5e1', padding: '32px', textAlign: 'center', borderRadius: '12px', background: '#f8fafc', cursor: 'pointer', transition: 'all 0.2s' }} onClick={() => document.getElementById('mediaUpload').click()}>
                <Camera size={32} color="#94a3b8" style={{ margin: '0 auto 12px' }} />
                <p style={{ fontWeight: '600', color: '#0f172a', fontSize: '14px' }}>Click to upload media</p>
                <p style={{ fontSize: '12px', color: '#64748b' }}>JPG, PNG, PDF up to 10MB</p>
                <input type="file" id="mediaUpload" style={{ display: 'none' }} onChange={async (e) => {
                  const file = e.target.files[0];
                  if (file) {
                    try {
                      const formData = new FormData();
                      formData.append('mediaFile', file);
                      // Make sure we have an item_id. If not, it might be a mock item without a DB ID.
                      if (!item.item_id) {
                        alert("Cannot upload: This item does not have a valid database ID.");
                        return;
                      }
                      formData.append('item_id', item.item_id);
                      formData.append('company_id', item.company_id || 1); // default fallback
                      formData.append('media_type', 'IMAGE');
                      formData.append('is_primary', item.primary_image_url ? 'false' : 'true');

                      const response = await fetch('http://localhost:2000/api/media/upload', {
                        method: 'POST',
                        body: formData
                      });

                      if (response.ok) {
                        alert('File uploaded successfully! Refresh the page to see changes.');
                      } else {
                        const err = await response.json();
                        alert('Upload failed: ' + (err.error || 'Unknown error'));
                      }
                    } catch (error) {
                      console.error("Upload error:", error);
                      alert('Upload error. Make sure the backend is running.');
                    }
                  }
                }} />
              </div>

              <div className="media-gallery" style={{ marginTop: '24px' }}>
                {item.primary_image_url && (
                  <div className="media-item" style={{ display: 'inline-block', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '8px' }}>
                    <img src={`http://localhost:5000${item.primary_image_url}`} style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '4px' }} alt="" />
                    <p style={{ fontSize: '11px', textAlign: 'center', marginTop: '4px' }}>Primary</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab !== "overview" && activeTab !== "documents" && (
          <div className="tab-pane placeholder-pane">
            <Layers size={40} color="#cbd5e1" />
            <p style={{ marginTop: '12px', color: '#64748b' }}>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} details coming soon.</p>
          </div>
        )}

      </div>

      {/* Lightbox Modal */}
      {isGalleryOpen && hasMultipleImages && (
        <div className="gallery-modal-overlay" onClick={() => setIsGalleryOpen(false)}>
          <div className="gallery-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="gallery-modal-close" onClick={() => setIsGalleryOpen(false)}>
              <X size={20} />
            </button>
            <div className="gallery-modal-body">
              <button className="gallery-nav-btn left" onClick={prevImage}>
                <ChevronLeft size={24} />
              </button>
              {/* Ensure proper path generation for images */}
              <img src={galleryImages[currentGalleryIndex].startsWith('http') ? galleryImages[currentGalleryIndex] : galleryImages[currentGalleryIndex].startsWith('/') ? galleryImages[currentGalleryIndex] : `http://localhost:5000${galleryImages[currentGalleryIndex]}`} alt={`Gallery ${currentGalleryIndex}`} />
              <button className="gallery-nav-btn right" onClick={nextImage}>
                <ChevronRight size={24} />
              </button>
            </div>
            <div className="gallery-modal-footer">
              Image {currentGalleryIndex + 1} of {galleryImages.length}
            </div>
          </div>
        </div>
      )}

    </aside>
  );
}

export default Item360Panel;

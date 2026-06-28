import { useMemo, useState, useEffect } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import { mockItems } from "../data/mockItems";
import ItemDrawer from "../modules/items/components/ItemDrawer";
import SmartFilterPopover from "../components/SmartFilterPopover";
import { Package, CheckCircle, AlertTriangle, XCircle, DollarSign, TrendingUp, Archive, Plus, Upload, Download, Edit2, Edit3, Tag, Settings, Filter, MoreVertical, ChevronUp, ChevronDown, ChevronsUpDown, Search, Grid, Activity, Percent, Maximize2, Minimize2, Eye, Copy, Trash2, Briefcase } from "lucide-react";
import EditFiltersPopover from "../components/EditFiltersPopover";

const AVAILABLE_FILTERS = [
  { id: "category_name", label: "Category", icon: <Grid size={14} />, theme: "blue" },
  { id: "brand_name", label: "Brand", icon: <Tag size={14} />, theme: "purple" },
  { id: "status", label: "Status", icon: <Activity size={14} />, theme: "emerald" },
  { id: "gst_rate_override", label: "GST Rate", icon: <Percent size={14} />, theme: "orange" },
  { id: "uom", label: "UOM", icon: <Package size={14} />, theme: "blue" },
];

function ItemsPage() {
  const [items, setItems] = useState(mockItems);
  const [selectedItem, setSelectedItem] = useState(null);
  const [drawerMode, setDrawerMode] = useState(null);
  const [prevItem, setPrevItem] = useState(null);
  const [prevMode, setPrevMode] = useState(null);
  const [isTableExpanded, setIsTableExpanded] = useState(false);
  const [openActionMenu, setOpenActionMenu] = useState(null);
  
  const [itemTypeView, setItemTypeView] = useState("GOODS");
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  
  const [filters, setFilters] = useState({
    category_name: [],
    brand_name: [],
    status: [],
    gst_rate_override: [],
    uom: []
  });

  const [visibleFilters, setVisibleFilters] = useState(["category_name", "brand_name", "status", "gst_rate_override"]);

  const [rowsPerPage, setRowsPerPage] = useState(20);
  const [sortConfig, setSortConfig] = useState({ key: "item_name", direction: "asc" });

  const handleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === "asc" ? "desc" : "asc",
    }));
  };

  const renderSortIcon = (field) => {
    if (sortConfig.key !== field) return <ChevronsUpDown size={12} style={{marginLeft: 4, opacity: 0.3, display: 'inline-block', verticalAlign: 'middle'}}/>;
    return sortConfig.direction === "asc" ? <ChevronUp size={12} style={{marginLeft: 4, display: 'inline-block', verticalAlign: 'middle'}}/> : <ChevronDown size={12} style={{marginLeft: 4, display: 'inline-block', verticalAlign: 'middle'}}/>;
  };

  useEffect(() => {
    if (drawerMode) setPrevMode(drawerMode);
    if (selectedItem) setPrevItem(selectedItem);
  }, [drawerMode, selectedItem]);

  // Global Keyboard Shortcuts for Items Page
  useEffect(() => {
    const handleGlobalKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'n') {
        e.preventDefault(); // Prevent browser new window
        setSelectedItem(null);
        setDrawerMode("create");
      }
    };
    
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  // Reset page and filters on toggle
  useEffect(() => {
    setCurrentPage(1);
    setFilters({
      category_name: [],
      brand_name: [],
      status: [],
      gst_rate_override: [],
      uom: []
    });
  }, [itemTypeView]);

  // Dynamic Options Generator for Smart Filters
  const getFilterOptions = (field) => {
    const baseItems = items.filter(item => item.item_type === itemTypeView && 
      (!searchQuery || (
          item.item_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.sku?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.item_code?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.category_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.brand_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.hsn_sac_code?.toLowerCase().includes(searchQuery.toLowerCase())
      ))
    );
    
    // Apply cross-filters (all filters except the current field)
    const applicableItems = baseItems.filter(item => {
       for (const [k, v] of Object.entries(filters)) {
          if (k === field) continue;
          if (v.length > 0 && !v.includes(item[k])) return false;
       }
       return true;
    });

    const counts = {};
    applicableItems.forEach(item => {
      // Cast to string to handle numeric values like gst_rate_override
      const val = item[field] === null || item[field] === undefined ? "" : item[field].toString();
      counts[val] = (counts[val] || 0) + 1;
    });
    
    return Object.keys(counts)
      .map(k => ({ value: k, count: counts[k] }))
      .sort((a, b) => b.count - a.count);
  };

  const categoryOptions = useMemo(() => getFilterOptions('category_name'), [items, itemTypeView, searchQuery, filters]);
  const brandOptions = useMemo(() => getFilterOptions('brand_name'), [items, itemTypeView, searchQuery, filters]);
  const statusOptions = useMemo(() => getFilterOptions('status'), [items, itemTypeView, searchQuery, filters]);
  const gstOptions = useMemo(() => getFilterOptions('gst_rate_override'), [items, itemTypeView, searchQuery, filters]);
  const uomOptions = useMemo(() => getFilterOptions('uom'), [items, itemTypeView, searchQuery, filters]);

  const OPTIONS_MAP = {
    category_name: categoryOptions,
    brand_name: brandOptions,
    status: statusOptions,
    gst_rate_override: gstOptions,
    uom: uomOptions
  };

  const filteredItems = useMemo(() => {
    return items
      .filter(item => item.item_type === itemTypeView)
      .filter(item => {
        if (!searchQuery) return true;
        const q = searchQuery.toLowerCase();
        return (
          item.item_name?.toLowerCase().includes(q) ||
          item.sku?.toLowerCase().includes(q) ||
          item.item_code?.toLowerCase().includes(q) ||
          item.category_name?.toLowerCase().includes(q) ||
          item.brand_name?.toLowerCase().includes(q) ||
          item.hsn_sac_code?.toLowerCase().includes(q)
        );
      })
      .filter(item => {
         // Apply Smart Filters
         for (const [k, v] of Object.entries(filters)) {
            const itemVal = item[k] === null || item[k] === undefined ? "" : item[k].toString();
            if (v.length > 0 && !v.includes(itemVal)) return false;
         }
         return true;
      })
      .sort((a, b) => {
        let aVal = a[sortConfig.key] ?? "";
        let bVal = b[sortConfig.key] ?? "";
        if (typeof aVal === "number" && typeof bVal === "number") {
          return sortConfig.direction === "asc" ? aVal - bVal : bVal - aVal;
        }
        aVal = aVal.toString().toLowerCase();
        bVal = bVal.toString().toLowerCase();
        return sortConfig.direction === "asc"
          ? aVal.localeCompare(bVal)
          : bVal.localeCompare(aVal);
      });
  }, [items, itemTypeView, sortConfig, searchQuery, filters]);

  const totalPages = Math.ceil(filteredItems.length / rowsPerPage) || 1;
  
  const paginatedItems = useMemo(() => {
    const start = (currentPage - 1) * rowsPerPage;
    return filteredItems.slice(start, start + rowsPerPage);
  }, [filteredItems, currentPage, rowsPerPage]);

  const handleSelectItem = (item) => {
    if (selectedItem?.item_id === item.item_id) {
      setSelectedItem(null);
      setDrawerMode(null);
    } else {
      setSelectedItem(item);
      setDrawerMode("view");
    }
  };

  const renderStatus = (status) => {
    switch (status) {
      case "ACTIVE":
        return <span className="badge-active">Active</span>;
      case "INACTIVE":
        return <span className="badge-inactive">Inactive</span>;
      case "DRAFT":
        return <span className="badge-warning">Draft</span>;
      case "DISCONTINUED":
        return <span className="badge-danger">Discontinued</span>;
      default:
        return <span className="badge-inactive">{status}</span>;
    }
  };

  return (
    <DashboardLayout>
      <div className="items-shell">
        <div className={`items-page-workspace ${drawerMode ? "drawer-open" : ""}`}>
          
          {/* KPI SECTION */}
          <div className={`items-kpi-container ${isTableExpanded ? "collapsed" : ""}`}>
            {/* TOP ROW */}
            <div className="kpi-row kpi-row-top">
              <div className="kpi-card-dream" style={{background: '#f4f8ff', borderColor: '#dbeafe'}}>
                <div className="kpi-icon-dream" style={{background: '#3b82f6', color: '#fff'}}><Package size={22}/></div>
                <div className="kpi-content-dream">
                   <p className="kpi-title-dream" style={{color: '#2563eb'}}>TOTAL ITEMS / SERVICES</p>
                   <h2 className="kpi-val-dream">1,254</h2>
                   <p className="kpi-sub-dream">Goods: 890 &nbsp; Services: 364</p>
                </div>
              </div>
              
              <div className="kpi-card-dream" style={{background: '#f0fdf4', borderColor: '#dcfce7'}}>
                <div className="kpi-icon-dream" style={{background: '#10b981', color: '#fff'}}><CheckCircle size={22}/></div>
                <div className="kpi-content-dream">
                   <p className="kpi-title-dream" style={{color: '#059669'}}>ACTIVE</p>
                   <h2 className="kpi-val-dream">1,178</h2>
                   <p className="kpi-sub-dream">93.9% of total</p>
                </div>
                <svg className="kpi-bg-chart" viewBox="0 0 100 30" preserveAspectRatio="none"><path d="M0,30 L20,20 L40,25 L60,10 L80,15 L100,5 L100,30 Z" fill="#d1fae5" opacity="0.6"/><path d="M0,30 L20,20 L40,25 L60,10 L80,15 L100,5" fill="none" stroke="#10b981" strokeWidth="2"/></svg>
              </div>
              
              <div className="kpi-card-dream" style={{background: '#fff7ed', borderColor: '#ffedd5'}}>
                <div className="kpi-icon-dream" style={{background: '#f59e0b', color: '#fff'}}><AlertTriangle size={22}/></div>
                <div className="kpi-content-dream">
                   <p className="kpi-title-dream" style={{color: '#d97706'}}>LOW STOCK</p>
                   <h2 className="kpi-val-dream">42</h2>
                   <p className="kpi-sub-dream">Needs attention</p>
                </div>
                <svg className="kpi-bg-chart" viewBox="0 0 100 30" preserveAspectRatio="none"><path d="M0,30 L30,25 L50,15 L70,20 L100,0 L100,30 Z" fill="#fef3c7" opacity="0.6"/><path d="M0,30 L30,25 L50,15 L70,20 L100,0" fill="none" stroke="#f59e0b" strokeWidth="2"/></svg>
              </div>
              
              <div className="kpi-card-dream" style={{background: '#fef2f2', borderColor: '#fee2e2'}}>
                <div className="kpi-icon-dream" style={{background: '#ef4444', color: '#fff'}}><XCircle size={22}/></div>
                <div className="kpi-content-dream">
                   <p className="kpi-title-dream" style={{color: '#dc2626'}}>OUT OF STOCK</p>
                   <h2 className="kpi-val-dream">15</h2>
                   <p className="kpi-sub-dream">Stock = 0</p>
                </div>
                <svg className="kpi-bg-chart" viewBox="0 0 100 30" preserveAspectRatio="none"><path d="M0,30 L20,28 L50,15 L80,5 L100,20 L100,30 Z" fill="#fee2e2" opacity="0.6"/><path d="M0,30 L20,28 L50,15 L80,5 L100,20" fill="none" stroke="#ef4444" strokeWidth="2"/></svg>
              </div>
            </div>

            {/* BOTTOM ROW */}
            <div className="kpi-row kpi-row-bottom">
              <div className="kpi-card-dream" style={{background: '#faf5ff', borderColor: '#f3e8ff'}}>
                <div className="kpi-icon-dream" style={{background: '#a855f7', color: '#fff'}}><DollarSign size={22}/></div>
                <div className="kpi-content-dream">
                   <p className="kpi-title-dream" style={{color: '#9333ea'}}>INVENTORY VALUE</p>
                   <h2 className="kpi-val-dream">₹2.48 Cr</h2>
                   <p className="kpi-sub-dream">Across all warehouses</p>
                </div>
                <div className="mini-pie-chart-v3"></div>
              </div>
              
              <div className="kpi-card-dream" style={{background: '#fefce8', borderColor: '#fef08a'}}>
                <div className="kpi-icon-dream" style={{background: '#eab308', color: '#fff'}}><TrendingUp size={22}/></div>
                <div className="kpi-content-dream">
                   <p className="kpi-title-dream" style={{color: '#ca8a04'}}>TOP SELLING <span style={{fontWeight:'normal'}}>(30 DAYS)</span></p>
                   <h2 className="kpi-val-dream">320 PCS</h2>
                   <p className="kpi-sub-dream">12 Items</p>
                </div>
                <div className="mini-chart-v3">
                   <div className="bar" style={{height:'30%'}}></div>
                   <div className="bar" style={{height:'60%'}}></div>
                   <div className="bar" style={{height:'40%'}}></div>
                   <div className="bar" style={{height:'80%'}}></div>
                   <div className="bar" style={{height:'50%'}}></div>
                </div>
              </div>
              
              <div className="kpi-card-dream" style={{background: '#f8fafc', borderColor: '#e2e8f0'}}>
                <div className="kpi-icon-dream" style={{background: '#3b82f6', color: '#fff'}}><Archive size={22}/></div>
                <div className="kpi-content-dream">
                   <p className="kpi-title-dream" style={{color: '#2563eb'}}>DEAD STOCK <span style={{fontWeight:'normal'}}>(90 DAYS)</span></p>
                   <h2 className="kpi-val-dream">67</h2>
                   <p className="kpi-sub-dream">No sale in 90 days</p>
                </div>
                <div className="mini-chart-v3-blue">
                   <div className="bar" style={{height:'50%'}}></div>
                   <div className="bar" style={{height:'20%'}}></div>
                   <div className="bar" style={{height:'80%'}}></div>
                   <div className="bar" style={{height:'40%'}}></div>
                   <div className="bar" style={{height:'60%'}}></div>
                </div>
              </div>
            </div>
          </div>

          {/* CONTROLS ROW */}
          <div className={`items-controls-row ${drawerMode ? 'compact-mode' : ''}`}>
             <div className="type-toggle-group">
                <button 
                  className={itemTypeView === 'GOODS' ? 'active' : ''} 
                  onClick={() => setItemTypeView('GOODS')}
                >
                  <div className="icon-wrapper"><Package size={16} style={{ color: itemTypeView === 'GOODS' ? '#ffffff' : '#2563eb' }}/></div>
                  <div className="toggle-text">
                    <div className="toggle-text-inner">
                      <span className="title">Items</span>
                      <span className="subtitle">890 items</span>
                    </div>
                  </div>
                </button>
                <button 
                  className={itemTypeView === 'SERVICE' ? 'active' : ''} 
                  onClick={() => setItemTypeView('SERVICE')}
                >
                  <div className="icon-wrapper"><Briefcase size={16} style={{ color: itemTypeView === 'SERVICE' ? '#ffffff' : '#f97316' }}/></div>
                  <div className="toggle-text">
                    <div className="toggle-text-inner">
                      <span className="title">Services</span>
                      <span className="subtitle">364 services</span>
                    </div>
                  </div>
                </button>
             </div>
             
             <div className="controls-search-bar">
               <Search size={16} className="search-icon" />
               <input 
                 type="text" 
                 placeholder={itemTypeView === 'GOODS' ? "Search items by name, SKU, brand..." : "Search services by name, code, category..."}
                 value={searchQuery}
                 onChange={(e) => setSearchQuery(e.target.value)}
               />
             </div>
             
             <div className="actions-group">
                <button className="btn-primary" onClick={() => { setDrawerMode('create'); setSelectedItem(null); }} disabled={drawerMode === 'create'} style={drawerMode === 'create' ? {opacity: 0.5, cursor: 'not-allowed'} : {}}><Plus size={16}/> <div className="btn-text"><span className="btn-text-inner">New Item</span></div></button>
                <button className="btn-action btn-import"><Upload size={16}/> <div className="btn-text"><span className="btn-text-inner">Import</span></div></button>
                <button className="btn-action btn-export"><Download size={16}/> <div className="btn-text"><span className="btn-text-inner">Export</span></div></button>
                <button className="btn-action btn-bulk"><Edit3 size={16}/> <div className="btn-text"><span className="btn-text-inner">Bulk Update</span></div></button>
                <button className="btn-action btn-print"><Tag size={16}/> <div className="btn-text"><span className="btn-text-inner">Print Labels</span></div></button>
                <button className="btn-action btn-columns"><Settings size={16}/> <div className="btn-text"><span className="btn-text-inner">Columns ▼</span></div></button>
             </div>
          </div>

          <div className="items-filter-row">
            {AVAILABLE_FILTERS.filter(f => visibleFilters.includes(f.id)).map(filterConfig => (
              <SmartFilterPopover 
                 key={filterConfig.id}
                 label={filterConfig.label} 
                 icon={filterConfig.icon}
                 colorTheme={filterConfig.theme}
                 options={OPTIONS_MAP[filterConfig.id]} 
                 selectedValues={filters[filterConfig.id]}
                 onChange={(val) => setFilters(p => ({...p, [filterConfig.id]: val}))}
                 onClear={() => setFilters(p => ({...p, [filterConfig.id]: []}))}
              />
            ))}
            <div style={{ marginLeft: "auto" }}>
              <EditFiltersPopover 
                availableFilters={AVAILABLE_FILTERS}
                visibleFilters={visibleFilters}
                onChange={setVisibleFilters}
              />
            </div>
          </div>

          <div className="items-table-container">
            <table className="items-table">
              <thead className="dark-table-header">
                <tr>
                  <th style={{width: '40px', textAlign: 'center'}}><input type="checkbox"/></th>
                  <th style={{width: '40px', textAlign: 'center', color: '#94a3b8'}}>#</th>
                  <th onClick={() => handleSort('item_name')} style={{cursor: 'pointer', minWidth: '280px'}}>Item {renderSortIcon('item_name')}</th>
                  <th onClick={() => handleSort('sku')} style={{cursor: 'pointer'}}>SKU / Code {renderSortIcon('sku')}</th>
                  <th onClick={() => handleSort('gst_rate_override')} style={{cursor: 'pointer'}}>GST {renderSortIcon('gst_rate_override')}</th>
                  <th onClick={() => handleSort('current_stock')} style={{cursor: 'pointer'}}>Current Stock<br/><small style={{color:'#94a3b8', fontWeight:'normal'}}>Avail. Stock</small> {renderSortIcon('current_stock')}</th>
                  <th onClick={() => handleSort('cost_price')} style={{cursor: 'pointer'}}>Cost Price {renderSortIcon('cost_price')}</th>
                  <th onClick={() => handleSort('selling_price')} style={{cursor: 'pointer'}}>Selling Price<br/><small style={{color:'#94a3b8', fontWeight:'normal'}}>MRP</small> {renderSortIcon('selling_price')}</th>
                  <th onClick={() => handleSort('inventory_value')} style={{cursor: 'pointer'}}>Value (₹) {renderSortIcon('inventory_value')}</th>
                  <th onClick={() => handleSort('status')} style={{cursor: 'pointer'}}>Status {renderSortIcon('status')}</th>
                  <th style={{textAlign: 'right', width: '32px', padding: '8px 4px'}}>Actions</th>
                  <th className="expand-cell" style={{width: '24px', textAlign: 'center', padding: '8px 4px'}}>
                    <button className="expand-table-btn" onClick={() => setIsTableExpanded(!isTableExpanded)} title={isTableExpanded ? "Collapse" : "Expand"} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}>
                      {isTableExpanded ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
                    </button>
                  </th>
                </tr>
              </thead>
              <tbody>
                {paginatedItems.map((item, index) => {
                  const serialNo = (currentPage - 1) * rowsPerPage + index + 1;
                  
                  // Simple logic to generate circular image based on item name
                  let bgColor = '#e2e8f0';
                  let content = item.item_name.charAt(0);
                  if (item.item_name.includes("Basketball")) { bgColor = '#ea580c'; content = '🏀'; }
                  if (item.item_name.includes("Football")) { bgColor = '#eab308'; content = '⚽'; }
                  if (item.item_name.includes("Racket")) { bgColor = '#94a3b8'; content = '🏸'; }
                  if (item.item_name.includes("Service")) { bgColor = '#f8fafc'; content = '👨‍🔧'; }
                  if (item.item_name.includes("Bat")) { bgColor = '#3b82f6'; content = '🏏'; }
                  if (item.item_name.includes("Tennis")) { bgColor = '#22c55e'; content = '🎾'; }

                  return (
                  <tr key={item.item_id} onClick={() => handleSelectItem(item)} className={selectedItem?.item_id === item.item_id ? "selected-row" : ""}>
                    <td onClick={(e) => e.stopPropagation()} style={{textAlign: 'center'}}><input type="checkbox"/></td>
                    <td style={{textAlign: 'center', color: '#64748b', fontSize: '12px', fontWeight: 500}}>{serialNo}</td>
                    <td>
                      <div className="item-cell">
                        <div className="item-thumb-v2" style={{background: bgColor, padding: item.primary_image_url ? 0 : undefined}}>
                          {item.primary_image_url ? (
                             <img src={`http://localhost:5000${item.primary_image_url}`} style={{width: '100%', height: '100%', objectFit: 'cover', borderRadius: '10px'}} alt="" />
                          ) : content}
                        </div>
                        <div className="item-name-col">
                           <strong className="text-13" title={item.item_name} style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', textOverflow: 'ellipsis', wordBreak: 'break-word', lineHeight: '1.4' }}>
                             {item.item_name}
                           </strong>
                           <small className="text-11">
                             {item.category_name}{item.brand_name && item.brand_name !== "-" ? `, ${item.brand_name}` : ""}
                             <span style={{color: '#cbd5e1', margin: '0 6px'}}>|</span>
                             {item.item_type === 'GOODS' ? 'HSN' : 'SAC'}: {item.hsn_sac_code || '-'}
                           </small>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="sku-cell">
                        <strong className="text-13">{item.sku}</strong>
                        <small className="text-11">{item.item_code}</small>
                      </div>
                    </td>
                    <td className="text-13">{item.gst_rate_override}%</td>
                    <td>
                      {item.item_type === 'GOODS' ? (
                        <div className="stock-cell">
                          <strong className="text-13">{item.current_stock} {item.unit_short_name}</strong>
                          <small className="text-12" style={{color: item.available_stock > 0 ? '#16a34a' : '#ef4444'}}>{item.available_stock} {item.unit_short_name}</small>
                        </div>
                      ) : (
                        <span className="text-13">-</span>
                      )}
                    </td>
                    <td className="text-13">{item.cost_price ? `₹${item.cost_price.toFixed(2)}` : "-"}</td>
                    <td>
                      <div className="price-cell">
                        <strong className="text-13">₹{item.selling_price.toFixed(2)}</strong>
                        <small className="text-11">₹{item.mrp.toFixed(2)}</small>
                      </div>
                    </td>
                    <td className="text-13">{item.inventory_value !== null ? `₹${item.inventory_value.toLocaleString()}` : "-"}</td>
                    <td>{renderStatus(item.status)}</td>
                    <td onClick={(e) => e.stopPropagation()} style={{textAlign: 'right', position: 'relative', padding: '8px 4px'}}>
                      <button className="icon-btn-v2" onClick={() => setOpenActionMenu(openActionMenu === item.item_id ? null : item.item_id)}>
                        <MoreVertical size={16}/>
                      </button>
                      {openActionMenu === item.item_id && (
                        <>
                          <div style={{position: 'fixed', inset: 0, zIndex: 40}} onClick={() => setOpenActionMenu(null)}></div>
                          <div className="action-dropdown-menu">
                            <button onClick={() => { setOpenActionMenu(null); handleSelectItem(item); }}><Eye size={14}/> View Details</button>
                            <button onClick={() => setOpenActionMenu(null)}><Edit2 size={14}/> Edit Item</button>
                            <button onClick={() => setOpenActionMenu(null)}><Copy size={14}/> Duplicate</button>
                            <div className="dropdown-divider"></div>
                            <button onClick={() => setOpenActionMenu(null)} className="text-danger"><Trash2 size={14}/> Delete</button>
                          </div>
                        </>
                      )}
                    </td>
                    <td style={{padding: '8px 4px'}}></td>
                  </tr>
                )})}
              </tbody>
            </table>
          </div>
          <div className="pagination-bar" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 24px', borderTop: '1px solid #e2e8f0', background: 'white' }}>
             <span className="text-12" style={{ color: '#64748b' }}>
               Showing {filteredItems.length > 0 ? (currentPage - 1) * rowsPerPage + 1 : 0} to {Math.min(currentPage * rowsPerPage, filteredItems.length)} of {filteredItems.length} items
             </span>
             <div className="page-controls" style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                <button 
                  className="icon-btn-v2" 
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  style={{ opacity: currentPage === 1 ? 0.5 : 1 }}
                >&lt;</button>
                {(() => {
                  const getVisiblePages = (current, total) => {
                    if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
                    if (current <= 4) return [1, 2, 3, 4, 5, '...', total];
                    if (current >= total - 3) return [1, '...', total - 4, total - 3, total - 2, total - 1, total];
                    return [1, '...', current - 1, current, current + 1, '...', total];
                  };
                  
                  return getVisiblePages(currentPage, totalPages).map((pageNum, index) => {
                    if (pageNum === '...') {
                      return <span key={`ellipsis-${index}`} style={{ color: '#94a3b8', margin: '0 4px', fontSize: '14px', alignSelf: 'flex-end', paddingBottom: '4px' }}>...</span>;
                    }
                    const isActive = currentPage === pageNum;
                    return (
                      <button 
                        key={pageNum}
                        className="icon-btn-v2"
                        style={{ background: isActive ? '#2563eb' : '', color: isActive ? '#fff' : '', fontWeight: isActive ? '600' : '500', transition: 'all 0.2s' }}
                        onClick={() => setCurrentPage(pageNum)}
                      >
                        {pageNum}
                      </button>
                    )
                  });
                })()}

                <button 
                  className="icon-btn-v2" 
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  style={{ opacity: currentPage === totalPages ? 0.5 : 1 }}
                >&gt;</button>

                <select 
                  className="text-12" 
                  value={rowsPerPage} 
                  onChange={(e) => { setRowsPerPage(Number(e.target.value)); setCurrentPage(1); }}
                  style={{ marginLeft: '12px', padding: '4px 8px', borderRadius: '6px', border: '1px solid #e2e8f0', outline: 'none', background: '#f8fafc', color: '#0f172a', fontWeight: '500' }}
                >
                  <option value={20}>20 / page</option>
                  <option value={50}>50 / page</option>
                  <option value={100}>100 / page</option>
                </select>
             </div>
          </div>
        </div>

        <div className={`items-right-drawer ${drawerMode ? "open" : ""}`}>
           <ItemDrawer
             isOpen={!!drawerMode}
             mode={drawerMode || prevMode}
             item={selectedItem || prevItem}
             onClose={() => {
               setDrawerMode(null);
               setSelectedItem(null);
             }}
             onEdit={() => setDrawerMode("edit")}
           />
        </div>
      </div>
    </DashboardLayout>
  );
}

export default ItemsPage;
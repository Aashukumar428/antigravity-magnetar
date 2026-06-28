import React, { useState, useEffect, useRef } from "react";
import Item360Panel from "./Item360Panel";
import {
  UploadCloud,
  FileText,
  ChevronRight,
  Barcode,
  Tag,
  Settings,
  FileBox,
  Box,
  Briefcase,
  Copy,
  AlertCircle,
  FilePlus,
  ChevronDown,
  ChevronUp,
  CheckCircle,
  Search,
  Clock,
  Image as ImageIcon,
  Check,
  LayoutTemplate,
} from "lucide-react";

import SearchableSelect from "./SearchableSelect";
import ItemHealthPanel from "./sections/ItemHealthPanel";
import ItemIdentitySection from "./sections/ItemIdentitySection";
import ItemSetupCarousel from "./sections/ItemSetupCarousel";
import ItemCreateFlow from "./ItemCreateFlow";
import ItemCapabilitiesSection from "./sections/ItemCapabilitiesSection";
import ItemPricingSection from "./sections/ItemPricingSection";
import { ItemDraftEngine } from "../engines/ItemDraftEngine";
import { ItemViewModel } from "../presentation/ItemViewModel";

// --- MAIN DRAWER COMPONENT ---
function ItemDrawer({ isOpen, mode, item, onClose, onEdit, onSave }) {
  // drawerMode: CREATE_QUICK, CREATE_FULL, VIEW_FULL, EDIT_FULL, DUPLICATE
  const initialMode =
    mode === "create"
      ? "CREATE_QUICK"
      : mode === "edit"
        ? "EDIT_FULL"
        : "VIEW_FULL";
  const [drawerMode, setDrawerMode] = useState(initialMode);
  const [setupStep, setSetupStep] = useState(1);
  const [activeTab, setActiveTab] = useState("basic");
  const [typedName, setTypedName] = useState("");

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
    history: [],
  });

  const nameInputRef = useRef(null);
  const priceInputRef = useRef(null);
  const drawerRef = useRef(null);

  // Reset state on open/mode change
  useEffect(() => {
    if (mode === "create") {
      setFormData({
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
        history: [],
      });
      setIsDirty(false);
      setSetupStep(1);
      setTypedName("");
      setDrawerMode("CREATE_QUICK");
    } else if (mode === "edit") {
      setDrawerMode("EDIT_FULL");
      setActiveTab("basic");
    } else if (mode === "view") {
      setDrawerMode("VIEW_FULL");
    }
  }, [mode, item]);

  // Handle outside clicks
  useEffect(() => {
    const handleDocumentClick = (e) => {
      if (!isOpen) return; // Ignore clicks if drawer is closed
      if (drawerMode === "VIEW_FULL") return;
      if (!drawerRef.current) return;

      // If clicking inside the drawer or any dropdown/modal that might be appended to body, do nothing
      if (drawerRef.current.contains(e.target)) return;

      // Allow clicks on search bar specifically
      if (
        e.target.closest(".controls-search-bar") ||
        e.target.closest('input[type="search"]')
      )
        return;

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

    document.addEventListener("click", handleDocumentClick, true);
    return () =>
      document.removeEventListener("click", handleDocumentClick, true);
  }, [drawerMode, isDirty, onClose, isOpen]);

  // Auto-focus on inputs per step
  useEffect(() => {
    if (drawerMode === "CREATE_QUICK") {
      if (setupStep === 2) {
        setTimeout(() => {
          nameInputRef.current?.focus();
        }, 50);
      } else if (setupStep === 3) {
        setTimeout(() => {
          priceInputRef.current?.focus();
        }, 50);
      }
    }
  }, [drawerMode, setupStep]);

  // Keyboard Navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (drawerMode === "VIEW_FULL") return;

      if (e.key === "Escape") {
        if (isDirty) {
          setShowCloseWarning(true);
        } else {
          onClose();
        }
      }

      if (e.key === "Enter" && !e.ctrlKey && !e.metaKey) {
        if (
          drawerMode === "CREATE_QUICK" &&
          setupStep === 2 &&
          formData.itemName
        ) {
          setSetupStep(3);
        }
      }

      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        if (drawerMode === "CREATE_FULL" || drawerMode === "EDIT_FULL") {
          handleSaveFull();
        } else if (drawerMode === "CREATE_QUICK" && setupStep === 3) {
          handleCreateItem();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isDirty, drawerMode, setupStep, formData, onClose, onSave]);

  // Engine execution via Pipeline -> ViewModel
  const engine = new ItemDraftEngine(formData);
  const renderModel = engine.getRenderModel();
  const viewModel = ItemViewModel.create(renderModel);

  const handleChange = (e) => {
    setIsDirty(true);
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Template selection moved to ItemSetupCarousel

  const handleCreateItem = () => {
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    let newSku = formData.sku;
    if (!newSku && formData.itemName) {
      const words = formData.itemName.split(" ").filter(w => w.length > 0);
      if (words.length === 1) {
        newSku = words[0].substring(0, 3).toUpperCase() + "-" + Math.floor(1000 + Math.random() * 9000);
      } else if (words.length >= 2) {
        newSku = words[0].substring(0, 3).toUpperCase() + "-" + words[1].substring(0, 3).toUpperCase();
      }
    }

    setFormData((prev) => ({
      ...prev,
      sku: newSku,
      history: [
        {
          action: "✓ Item Created",
          date: "Today",
          time: timeStr,
          user: "Admin User",
        },
      ],
    }));

    setToastMessage(`✓ ${formData.itemName || "Item"} created successfully.`);
    setShowToast(true);

    // Animation sequence
    setTimeout(() => {
      setDrawerMode("CREATE_FULL");
      setActiveTab("basic");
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



  // Dynamic Header Text
  const getHeaderText = () => {
    if (drawerMode === "CREATE_QUICK") {
      return typedName ? typedName.toUpperCase() : "NEW ITEM";
    }
    if (drawerMode === "CREATE_FULL") return formData.itemName || "Setup Item";
    if (drawerMode === "EDIT_FULL")
      return `Edit ${formData.itemName || "Item"}`;
    return formData.itemName || "View Item";
  };

  if (drawerMode === "VIEW_FULL") {
    return <Item360Panel item={item} onClose={onClose} onEdit={onEdit} />;
  }

  return (
    <aside
      ref={drawerRef}
      className="item-360-panel"
      style={{ width: "100%", height: "100%", position: "relative" }}
    >
      {showToast && (
        <div
          style={{
            position: "absolute",
            top: "16px",
            left: "50%",
            transform: "translateX(-50%)",
            background: "#10b981",
            color: "white",
            padding: "10px 20px",
            borderRadius: "24px",
            fontSize: "14px",
            fontWeight: "500",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            zIndex: 200,
            boxShadow: "0 4px 12px rgba(16, 185, 129, 0.3)",
            animation:
              "fadeInDown 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
          }}
        >
          {toastMessage}
        </div>
      )}

      {showCloseWarning && (
        <div className="unsaved-warning-overlay">
          <div className="unsaved-warning-modal">
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                marginBottom: "16px",
                color: "#f59e0b",
              }}
            >
              <AlertCircle size={20} />
              <h3 style={{ margin: 0 }}>You have unsaved changes.</h3>
            </div>
            <p>
              Saving as Draft preserves your work so you can continue later.
            </p>
            <div className="unsaved-actions">
              <button
                style={{
                  background: "#f1f5f9",
                  color: "#475569",
                  border: "none",
                  padding: "10px",
                  borderRadius: "6px",
                  fontWeight: "500",
                  cursor: "pointer",
                }}
                onClick={() => setShowCloseWarning(false)}
              >
                Continue Editing
              </button>
              <button
                className="btn-primary"
                onClick={() => {
                  onSave?.(formData);
                  onClose();
                }}
              >
                Save Draft
              </button>
              <button
                className="btn-discard"
                onClick={() => {
                  setShowCloseWarning(false);
                  onClose();
                }}
              >
                Discard Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STICKY HEADER */}
      <div
        className="drawer-header"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "10px 16px",
          flexShrink: 0,
          background: "#0f172a",
          borderBottom: "1px solid #1e293b",
        }}
      >
        <div style={{ flex: 1, minWidth: 0, paddingRight: '16px' }}>
          <div
            className="drawer-kicker"
            style={{
              fontSize: "13px",
              fontWeight: 700,
              color: "white",
              letterSpacing: "0.5px",
              textTransform: "uppercase",
              transition: "all var(--motion-hover)",
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              textOverflow: "ellipsis",
              wordBreak: "break-word",
              lineHeight: "1.4"
            }}
          >
            {getHeaderText()}
          </div>
        </div>

        <div
          className="drawer-header-actions"
          style={{ flex: 1, justifyContent: "flex-end", display: "flex", alignItems: "center" }}
        >
          {drawerMode === "CREATE_QUICK" && setupStep === 1 && (
            <button
              className="btn-action"
              style={{
                marginRight: "8px",
                fontSize: "12px",
                background: "rgba(255, 255, 255, 0.1)",
                color: "white",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                padding: "6px 12px",
                borderRadius: "6px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
              }}
              title="Duplicate existing item data"
            >
              <Copy size={14} style={{ marginRight: "4px" }} /> Copy Existing
            </button>
          )}
          <button
            type="button"
            className="drawer-close-btn"
            onClick={() => (isDirty ? setShowCloseWarning(true) : onClose())}
            aria-label="Close"
            style={{
              background: "transparent",
              border: "none",
              color: "#cbd5e1",
              fontSize: "24px",
              cursor: "pointer",
              padding: 0,
              width: "28px",
              height: "28px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "4px"
            }}
          >
            ×
          </button>
        </div>
      </div>

      {/* SCROLLABLE CONTENT */}
      <div
        className="drawer-content"
        style={{
          padding: drawerMode === "CREATE_QUICK" ? "0" : "var(--space-lg)",
          overflowY: "auto",
          overflowX: "hidden",
          flex: 1,
          minHeight: 0,
        }}
      >
        {drawerMode === "CREATE_QUICK" ? (
          <ItemCreateFlow
             onNameChange={(name) => setTypedName(name)}
             onSave={(data) => {
                onSave({
                   ...formData,
                   itemName: data.name,
                   sellingPrice: data.price,
                   category: data.predictions?.category?.value || "",
                   brand: data.predictions?.brand?.value || "",
                   uom: data.predictions?.uom?.value || "",
                   hsn: data.predictions?.hsn?.value || "",
                   gst: data.predictions?.gst?.value || ""
                });
                onClose();
             }}
          />
        ) : (
          <div
            className="advanced-entry-view"
            style={{ animation: "fadeIn 0.3s ease" }}
          >
            {drawerMode !== "CREATE_FULL" && (
              <div
                className="advanced-tabs-nav"
                style={{
                  display: "flex",
                  gap: "8px",
                  overflowX: "auto",
                  paddingBottom: "12px",
                  marginBottom: "24px",
                  borderBottom: "1px solid #e2e8f0",
                  padding: "0 4px 12px 4px",
                }}
              >
                <button
                  className={`advanced-tab-btn ${activeTab === "basic" ? "active" : ""}`}
                  onClick={() => setActiveTab("basic")}
                  style={{
                    whiteSpace: "nowrap",
                    padding: "8px 16px",
                    background: activeTab === "basic" ? "white" : "transparent",
                    border: activeTab === "basic" ? "1px solid #e2e8f0" : "none",
                    borderRadius: "8px",
                    cursor: "pointer",
                    color: activeTab === "basic" ? "#0f172a" : "#64748b",
                    fontWeight: activeTab === "basic" ? "600" : "500",
                    boxShadow:
                      activeTab === "basic"
                        ? "0 1px 2px rgba(0,0,0,0.05)"
                        : "none",
                  }}
                >
                  Overview
                </button>
                <button
                  className={`advanced-tab-btn ${activeTab === "pricing" ? "active" : ""}`}
                  onClick={() => setActiveTab("pricing")}
                  style={{
                    whiteSpace: "nowrap",
                    padding: "8px 16px",
                    background: activeTab === "pricing" ? "white" : "transparent",
                    border:
                      activeTab === "pricing" ? "1px solid #e2e8f0" : "none",
                    borderRadius: "8px",
                    cursor: "pointer",
                    color: activeTab === "pricing" ? "#0f172a" : "#64748b",
                    fontWeight: activeTab === "pricing" ? "600" : "500",
                  }}
                >
                  Pricing
                </button>
                {formData.itemType !== "SERVICE" && (
                  <button
                    className={`advanced-tab-btn ${activeTab === "inventory" ? "active" : ""}`}
                    onClick={() => setActiveTab("inventory")}
                    style={{
                      whiteSpace: "nowrap",
                      padding: "8px 16px",
                      background:
                        activeTab === "inventory" ? "white" : "transparent",
                      border:
                        activeTab === "inventory" ? "1px solid #e2e8f0" : "none",
                      borderRadius: "8px",
                      cursor: "pointer",
                      color: activeTab === "inventory" ? "#0f172a" : "#64748b",
                      fontWeight: activeTab === "inventory" ? "600" : "500",
                    }}
                  >
                    Inventory
                  </button>
                )}
                <button
                  className={`advanced-tab-btn ${activeTab === "tax" ? "active" : ""}`}
                  onClick={() => setActiveTab("tax")}
                  style={{
                    whiteSpace: "nowrap",
                    padding: "8px 16px",
                    background: activeTab === "tax" ? "white" : "transparent",
                    border: activeTab === "tax" ? "1px solid #e2e8f0" : "none",
                    borderRadius: "8px",
                    cursor: "pointer",
                    color: activeTab === "tax" ? "#0f172a" : "#64748b",
                    fontWeight: activeTab === "tax" ? "600" : "500",
                  }}
                >
                  Tax
                </button>
                <button
                  className={`advanced-tab-btn ${activeTab === "media" ? "active" : ""}`}
                  onClick={() => setActiveTab("media")}
                  style={{
                    whiteSpace: "nowrap",
                    padding: "8px 16px",
                    background: activeTab === "media" ? "white" : "transparent",
                    border: activeTab === "media" ? "1px solid #e2e8f0" : "none",
                    borderRadius: "8px",
                    cursor: "pointer",
                    color: activeTab === "media" ? "#0f172a" : "#64748b",
                    fontWeight: activeTab === "media" ? "600" : "500",
                  }}
                >
                  Media
                </button>
                <button
                  className={`advanced-tab-btn ${activeTab === "history" ? "active" : ""}`}
                  onClick={() => setActiveTab("history")}
                  style={{
                    whiteSpace: "nowrap",
                    padding: "8px 16px",
                    background: activeTab === "history" ? "white" : "transparent",
                    border:
                      activeTab === "history" ? "1px solid #e2e8f0" : "none",
                    borderRadius: "8px",
                    cursor: "pointer",
                    color: activeTab === "history" ? "#0f172a" : "#64748b",
                    fontWeight: activeTab === "history" ? "600" : "500",
                  }}
                >
                  History
                </button>
              </div>
            )}

            {(drawerMode === "CREATE_FULL" || activeTab === "basic") && (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "24px",
                }}
              >
                {/* Dynamic Readiness Panel via ViewModel */}
                <ItemHealthPanel health={viewModel.health} />
                <ItemIdentitySection
                  formData={formData}
                  handleChange={handleChange}
                  setFormData={setFormData}
                  setIsDirty={setIsDirty}
                  fieldIntelligence={viewModel.fields}
                />

                <ItemCapabilitiesSection
                  draft={formData}
                  setDraft={setFormData}
                  setActiveTab={setActiveTab}
                />
              </div>
            )}

            {(drawerMode === "CREATE_FULL" || activeTab === "pricing") && (
              <ItemPricingSection
                draft={formData}
                handleChange={handleChange}
              />
            )}

            {drawerMode !== "CREATE_FULL" && activeTab === "history" && (
              <div style={{ padding: "24px 0" }}>
                <h3
                  style={{
                    fontSize: "16px",
                    fontWeight: "bold",
                    marginBottom: "24px",
                  }}
                >
                  Timeline
                </h3>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "24px",
                  }}
                >
                  {formData.history.map((h, i) => (
                    <div key={i} style={{ display: "flex", gap: "16px" }}>
                      <div
                        style={{
                          width: "32px",
                          height: "32px",
                          borderRadius: "50%",
                          background: "#eff6ff",
                          color: "#3b82f6",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        <Clock size={16} />
                      </div>
                      <div>
                        <p
                          style={{
                            margin: "0 0 4px 0",
                            fontWeight: "600",
                            color: "#0f172a",
                            fontSize: "14px",
                          }}
                        >
                          {h.action}
                        </p>
                        <p
                          style={{
                            margin: 0,
                            fontSize: "13px",
                            color: "#64748b",
                          }}
                        >
                          {h.date} at {h.time} by {h.user}
                        </p>
                      </div>
                    </div>
                  ))}
                  {formData.history.length === 0 && (
                    <p style={{ color: "#94a3b8", fontSize: "14px" }}>
                      No history recorded yet.
                    </p>
                  )}
                </div>
              </div>
            )}

            {drawerMode !== "CREATE_FULL" && activeTab === "media" && (
              <div style={{ padding: "16px 0" }}>
                <div className="media-dropzone">
                  <UploadCloud
                    size={48}
                    color="#94a3b8"
                    style={{ margin: "0 auto 16px auto" }}
                  />
                  <h3
                    style={{
                      margin: "0 0 8px 0",
                      color: "#0f172a",
                      fontSize: "16px",
                    }}
                  >
                    Drag & Drop files here
                  </h3>
                  <p
                    style={{
                      margin: "0 0 16px 0",
                      color: "#64748b",
                      fontSize: "14px",
                    }}
                  >
                    or click to browse from your computer
                  </p>
                  <p
                    style={{
                      margin: "0",
                      color: "#94a3b8",
                      fontSize: "12px",
                      fontWeight: "500",
                    }}
                  >
                    Supported: PNG, JPEG, WEBP, PDF, Video
                  </p>
                </div>
              </div>
            )}

            {activeTab !== "basic" &&
              activeTab !== "history" &&
              activeTab !== "media" && (
                <div
                  style={{
                    padding: "40px 0",
                    textAlign: "center",
                    color: "#64748b",
                  }}
                >
                  <Settings
                    size={32}
                    style={{ opacity: 0.5, marginBottom: "16px" }}
                  />
                  <p>The {activeTab} tab configuration will appear here.</p>
                </div>
              )}
          </div>
        )}
      </div>

      {/* STICKY FOOTER */}
      {drawerMode !== "CREATE_QUICK" && (
        <div
          className="drawer-footer-sticky"
          style={{
            flexShrink: 0,
            background: "white",
            borderTop: "1px solid #e2e8f0",
            marginTop: "auto",
            display: "flex",
            flexDirection: "column"
          }}
        >
          {/* Pre-Save Summary */}
          {viewModel.health && !viewModel.health.isComplete && viewModel.health.recommendations?.length > 0 && (
            <div style={{ padding: "16px 24px", background: "#f8fafc", borderBottom: "1px solid #e2e8f0" }}>
              <p style={{ margin: "0 0 8px 0", fontSize: "14px", color: "#0f172a", fontWeight: "600" }}>
                Great start. This item is ready for Quick Build.
              </p>
              <div style={{ display: "flex", gap: "12px", alignItems: "center", marginBottom: "8px" }}>
                <span style={{ fontSize: "13px", color: "#64748b" }}>Remaining recommendations:</span>
                <div style={{ display: "flex", gap: "6px" }}>
                  {viewModel.health.recommendations.map((r, i) => (
                    <span key={i} style={{ fontSize: "12px", padding: "2px 8px", background: "#e2e8f0", color: "#475569", borderRadius: "12px" }}>
                      {r.field}
                    </span>
                  ))}
                </div>
              </div>
              <p style={{ margin: 0, fontSize: "12px", color: "#94a3b8" }}>(You can complete them later)</p>
            </div>
          )}
          
          <div style={{
            padding: "16px 24px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          }}>
            <div style={{ fontSize: "13px", color: "#64748b", fontStyle: "italic" }}>
              "{viewModel.footerMessage}"
            </div>
            <div style={{ display: "flex", gap: "12px" }}>
              <button
                className="cancel-party-btn"
                onClick={() => {
                  onSave?.(formData);
                  setIsDirty(false);
                }}
                style={{
                  padding: "10px 20px",
                  background: "white",
                  border: "1px solid #e2e8f0",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "500",
                  color: "#475569",
                }}
              >
                Save Draft
              </button>
              <button
                className="btn-primary"
                onClick={handleSaveFull}
                style={{
                  padding: "10px 20px",
                  background: "#2563eb",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "500",
                }}
              >
                {viewModel.actions.saveButtonText}
              </button>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}

export default ItemDrawer;

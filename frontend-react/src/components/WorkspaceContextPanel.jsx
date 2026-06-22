import { useState } from "react";

const IconPlus = ({ size = 14 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>;
const IconUsers = ({ size = 14 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
const IconInfo = ({ size = 18 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>;
const IconBuilding = ({ size = 16 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M12 6h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M16 6h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/><path d="M8 6h.01"/><path d="M9 22v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3"/><rect width="16" height="20" x="4" y="2" rx="2"/></svg>;
const IconFileText = ({ size = 14 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>;
const IconArrowUpRight = ({ size = 14 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>;
const IconDollar = ({ size = 14 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" x2="12" y1="2" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>;
const IconPackage = ({ size = 14 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>;
const IconEye = ({ size = 14 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>;
const IconShoppingCart = ({ size = 14 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 1 1.95-1.57l1.65-7.43H5.12"/></svg>;
const IconReceipt = ({ size = 14 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 17.5v-11"/></svg>;
const IconImage = ({ size = 14 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>;
const IconCheckSquare = ({ size = 14 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 11 3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>;
const IconClock = ({ size = 14 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>;
const IconCheck = ({ size = 14 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>;
const IconAlert = ({ size = 14 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>;
const IconCalendar = ({ size = 14 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>;
const IconUser = ({ size = 14 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;
const IconHash = ({ size = 14 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="9" y2="9"/><line x1="4" x2="20" y1="15" y2="15"/><line x1="10" x2="8" y1="3" y2="21"/><line x1="16" x2="14" y1="3" y2="21"/></svg>;
const IconLink = ({ size = 14 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>;

const tabs = ["Context", "Files", "Tasks", "Details"];

const recentActivity = [
  { date: "17 Jun 2026", text: "Quotation QT-2026-0017 sent", type: "quotation", color: "#6366f1" },
  { date: "15 Jun 2026", text: "Payment of ₹20,000 received", type: "payment", color: "#10b981" },
  { date: "13 Jun 2026", text: "Order SO-2026-0042 created", type: "order", color: "#f59e0b" },
  { date: "10 Jun 2026", text: "Invoice INV-0156 generated", type: "invoice", color: "#ec4899" },
];

const quickActions = [
  { label: "New Quotation", icon: IconFileText },
  { label: "New Order", icon: IconShoppingCart },
  { label: "New Invoice", icon: IconReceipt },
  { label: "View Customer", icon: IconEye },
];

const filesData = [
  { name: "Quotation_QT-2026-0018.pdf", type: "pdf", size: "245 KB", date: "Today, 10:32 AM", icon: IconFileText, color: "#ef4444" },
  { name: "Product_Catalog_2026.xlsx", type: "excel", size: "1.2 MB", date: "Yesterday", icon: IconPackage, color: "#10b981" },
  { name: "Dev_Traders_GST_Certificate.jpg", type: "image", size: "856 KB", date: "12 Jun 2026", icon: IconImage, color: "#8b5cf6" },
  { name: "Invoice_INV-0157.pdf", type: "pdf", size: "180 KB", date: "10 Jun 2026", icon: IconFileText, color: "#ef4444" },
];

const tasksData = [
  { id: 1, title: "Prepare quotation for Dev Traders", status: "completed", assignee: "Neha", due: "17 Jun", priority: "high" },
  { id: 2, title: "Follow up on payment", status: "in-progress", assignee: "Raj", due: "18 Jun", priority: "medium" },
  { id: 3, title: "Update stock for cricket kits", status: "open", assignee: "Warehouse", due: "20 Jun", priority: "low" },
  { id: 4, title: "Send delivery schedule", status: "overdue", assignee: "Aashu", due: "14 Jun", priority: "high" },
];

const detailsData = [
  { label: "Chat Created", value: "15 Jun 2026, 09:30 AM", icon: IconCalendar },
  { label: "Members", value: "5 (Raj, Aashu, Neha, Amit, Karan)", icon: IconUsers },
  { label: "Linked Customer", value: "Dev Traders", icon: IconBuilding },
  { label: "Linked Orders", value: "SO-2026-0042, SO-2026-0038", icon: IconShoppingCart },
  { label: "Linked Quotations", value: "QT-2026-0018, QT-2026-0017", icon: IconFileText },
  { label: "Linked Invoices", value: "INV-0157, INV-0156", icon: IconReceipt },
  { label: "Chat ID", value: "#CH-2026-0042", icon: IconHash },
  { label: "Total Messages", value: "1,247", icon: IconMessage },
];

function IconMessage({ size = 14 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>;
}

const activityIcon = (type) => {
  if (type === "quotation") return <IconFileText size={12} />;
  if (type === "payment") return <IconDollar size={12} />;
  if (type === "order") return <IconPackage size={12} />;
  return <IconFileText size={12} />;
};

const statusConfig = {
  completed: { label: "Completed", color: "#10b981", bg: "#dcfce7", icon: IconCheck },
  "in-progress": { label: "In Progress", color: "#f59e0b", bg: "#fef3c7", icon: IconClock },
  open: { label: "Open", color: "#6366f1", bg: "#e0e7ff", icon: IconCheckSquare },
  overdue: { label: "Overdue", color: "#ef4444", bg: "#fee2e2", icon: IconAlert },
};

function WorkspaceContextPanel({ activeChatId }) {
  const [activeTab, setActiveTab] = useState("Context");
  const [taskFilter, setTaskFilter] = useState("all");

  const filteredTasks = taskFilter === "all" ? tasksData : tasksData.filter(t => t.status === taskFilter);

  return (
    <div className="workspace-context">
      <div className="context-top-actions">
        <button className="context-btn-primary"><IconPlus size={14} /> New Chat</button>
        <button className="context-btn-secondary"><IconUsers size={14} /> Create Group</button>
        <button className="context-btn-icon" title="Info"><IconInfo size={18} /></button>
      </div>

      <div className="context-tabs">
        {tabs.map((tab) => (
          <button key={tab} className={`context-tab ${activeTab === tab ? "active" : ""}`} onClick={() => setActiveTab(tab)}>{tab}</button>
        ))}
      </div>

      {activeTab === "Context" && (
        <>
          <div className="context-section">
            <div className="context-section-header">
              <h4>Linked to this Chat</h4>
              <button className="context-edit-link">Edit</button>
            </div>
            <div className="context-linked-card">
              <div className="linked-card-icon"><IconBuilding size={20} /></div>
              <div className="linked-card-info"><strong>Dev Traders</strong><span>Customer</span></div>
              <span className="linked-status-badge active">Active</span>
            </div>
          </div>

          <div className="context-section">
            <div className="context-section-header">
              <h4>Customer Overview</h4>
              <button className="context-view-link">View 360° <IconArrowUpRight size={12} /></button>
            </div>
            <div className="context-stats-list">
              <div className="context-stat-row"><span className="stat-label">Outstanding</span><span className="stat-value danger">₹45,000.00</span></div>
              <div className="context-stat-row"><span className="stat-label">Credit Limit</span><span className="stat-value">₹1,00,000.00</span></div>
              <div className="context-stat-row"><span className="stat-label">Open Quotations</span><span className="stat-value">3</span></div>
              <div className="context-stat-row"><span className="stat-label">Open Orders</span><span className="stat-value">5</span></div>
              <div className="context-stat-row"><span className="stat-label">Open Invoices</span><span className="stat-value">2</span></div>
            </div>
          </div>

          <div className="context-section">
            <div className="context-section-header">
              <h4>Recent Activity</h4>
              <button className="context-view-link">View All</button>
            </div>
            <div className="context-activity-list">
              {recentActivity.map((item, i) => (
                <div key={i} className="context-activity-item">
                  <div className="activity-icon" style={{ backgroundColor: item.color + "15", color: item.color }}>{activityIcon(item.type)}</div>
                  <div className="activity-content">
                    <span className="activity-date">{item.date}</span>
                    <span className="activity-text">{item.text}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="context-section">
            <h4>Quick Actions</h4>
            <div className="context-quick-actions">
              {quickActions.map((action, i) => (
                <button key={i} className="quick-action-btn"><action.icon size={14} /><span>{action.label}</span></button>
              ))}
            </div>
          </div>
        </>
      )}

      {activeTab === "Files" && (
        <div className="files-tab">
          <div className="context-section">
            <div className="context-section-header"><h4>Shared Files</h4><span className="file-count">{filesData.length} files</span></div>
            <div className="files-list">
              {filesData.map((file, i) => (
                <div key={i} className="file-item">
                  <div className="file-icon" style={{ color: file.color }}><file.icon size={18} /></div>
                  <div className="file-info">
                    <strong>{file.name}</strong>
                    <span>{file.size} • {file.date}</span>
                  </div>
                  <button className="file-download"><IconArrowUpRight size={14} /></button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === "Tasks" && (
        <div className="tasks-tab">
          <div className="context-section">
            <div className="context-section-header">
              <h4>Linked Tasks</h4>
              <div className="task-filters">
                {["all", "open", "in-progress", "completed", "overdue"].map(f => (
                  <button key={f} className={`task-filter ${taskFilter === f ? "active" : ""}`} onClick={() => setTaskFilter(f)}>
                    {f === "all" ? "All" : f === "in-progress" ? "In Progress" : f.charAt(0).toUpperCase() + f.slice(1)}
                  </button>
                ))}
              </div>
            </div>
            <div className="tasks-list">
              {filteredTasks.map((task) => {
                const cfg = statusConfig[task.status];
                return (
                  <div key={task.id} className={`task-item ${task.status}`}>
                    <div className="task-status-icon" style={{ background: cfg.bg, color: cfg.color }}><cfg.icon size={12} /></div>
                    <div className="task-info">
                      <strong>{task.title}</strong>
                      <div className="task-meta">
                        <span className="task-assignee"><IconUser size={10} /> {task.assignee}</span>
                        <span className="task-due"><IconClock size={10} /> Due {task.due}</span>
                        <span className={`task-priority ${task.priority}`}>{task.priority}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {activeTab === "Details" && (
        <div className="details-tab">
          <div className="context-section">
            <h4>Chat Details</h4>
            <div className="details-list">
              {detailsData.map((d, i) => (
                <div key={i} className="detail-row">
                  <div className="detail-icon"><d.icon size={14} /></div>
                  <div className="detail-info">
                    <span className="detail-label">{d.label}</span>
                    <span className="detail-value">{d.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default WorkspaceContextPanel;
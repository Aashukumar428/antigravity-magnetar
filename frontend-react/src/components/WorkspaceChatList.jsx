import { useState, useRef, useEffect } from "react";

const IconSearch = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
);
const IconSliders = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 21v-7a4 4 0 0 1 4-4h8a4 4 0 0 0 4-4V3"/><path d="M21 3v7a4 4 0 0 1-4 4H9a4 4 0 0 0-4 4v7"/></svg>
);
const IconMoreVertical = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></svg>
);
const IconPin = ({ size = 12 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" x2="12" y1="17" y2="22"/><path d="M5 17h14v-1.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V6h1a2 2 0 0 0 0-4H8a2 2 0 0 0 0 4h1v4.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24Z"/></svg>
);
const IconArchive = ({ size = 12 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>
);
const IconBellOff = ({ size = 12 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/><path d="m2 2 20 20"/></svg>
);
const IconMail = ({ size = 12 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
);
const IconUserPlus = ({ size = 12 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" x2="19" y1="8" y2="14"/><line x1="22" x2="16" y1="11" y2="11"/></svg>
);
const IconDownload = ({ size = 12 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
);

const tabs = ["All", "Direct", "Groups", "My Notes"];

const initialChats = [
  { id: 1, name: "Aashu", role: "Co-Owner", lastMessage: "Let's review the quotation.", time: "10:32 AM", unread: 2, online: true, avatar: "https://ui-avatars.com/api/?name=Aashu&background=6366f1&color=fff", type: "direct", pinned: true, archived: false, muted: false },
  { id: 2, name: "Accounts Team", role: "", lastMessage: "Neha: Invoice INV-0157 updated", time: "10:20 AM", unread: 4, online: false, avatar: "https://ui-avatars.com/api/?name=Accounts+Team&background=8b5cf6&color=fff", type: "group", pinned: false, archived: false, muted: false },
  { id: 3, name: "Sales Team", role: "", lastMessage: "Amit: Meeting at 4 PM today", time: "09:45 AM", unread: 1, online: false, avatar: "https://ui-avatars.com/api/?name=Sales+Team&background=10b981&color=fff", type: "group", pinned: false, archived: false, muted: false },
  { id: 4, name: "Dev Traders", role: "Customer", lastMessage: "You: Quotation sent", time: "09:30 AM", unread: 0, online: false, avatar: "https://ui-avatars.com/api/?name=Dev+Traders&background=f59e0b&color=fff", type: "direct", pinned: false, archived: false, muted: false },
  { id: 5, name: "My Notes", role: "Self", lastMessage: "Reminder: Follow up with Dev...", time: "Yesterday", unread: 0, online: false, avatar: "https://ui-avatars.com/api/?name=My+Notes&background=f59e0b&color=fff", type: "notes", pinned: false, archived: false, muted: false },
  { id: 6, name: "Purchase Team", role: "", lastMessage: "Karan: GRN-0456 is pending", time: "Yesterday", unread: 0, online: false, avatar: "https://ui-avatars.com/api/?name=Purchase+Team&background=ec4899&color=fff", type: "group", pinned: false, archived: false, muted: false },
  { id: 7, name: "Warehouse", role: "", lastMessage: "Stock update for this week", time: "Yesterday", unread: 0, online: false, avatar: "https://ui-avatars.com/api/?name=Warehouse&background=06b6d4&color=fff", type: "group", pinned: false, archived: false, muted: false },
  { id: 8, name: "Admin Alerts", role: "", lastMessage: "System: Backup completed", time: "Yesterday", unread: 0, online: false, avatar: "https://ui-avatars.com/api/?name=Admin+Alerts&background=ef4444&color=fff", type: "group", pinned: false, archived: false, muted: false },
  { id: 9, name: "Rohit", role: "Manager", lastMessage: "Thanks Raj!", time: "12 Jun", unread: 0, online: false, avatar: "https://ui-avatars.com/api/?name=Rohit&background=64748b&color=fff", type: "direct", pinned: false, archived: false, muted: false },
];

const dropdownOptions = [
  { label: "Pin Chat", icon: IconPin, action: "pin" },
  { label: "Archive Chat", icon: IconArchive, action: "archive" },
  { label: "Mute Notifications", icon: IconBellOff, action: "mute" },
  { label: "Mark Unread", icon: IconMail, action: "unread" },
  { label: "Assign Owner", icon: IconUserPlus, action: "assign" },
  { label: "Export Chat", icon: IconDownload, action: "export" },
];

function useClickOutside(ref, onClickOutside) {
  useEffect(() => {
    function handleClick(e) { if (ref.current && !ref.current.contains(e.target)) onClickOutside(); }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [ref, onClickOutside]);
}

function WorkspaceChatList({ activeChatId, onChatSelect }) {
  const [activeTab, setActiveTab] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [chats, setChats] = useState(initialChats);
  const [openDropdown, setOpenDropdown] = useState(null);
  const dropdownRef = useRef(null);

  useClickOutside(dropdownRef, () => setOpenDropdown(null));

  const handleAction = (chatId, action) => {
    setChats(prev => prev.map(c => {
      if (c.id !== chatId) return c;
      if (action === "pin") return { ...c, pinned: !c.pinned };
      if (action === "archive") return { ...c, archived: !c.archived };
      if (action === "mute") return { ...c, muted: !c.muted };
      if (action === "unread") return { ...c, unread: c.unread ? 0 : 1 };
      return c;
    }));
    setOpenDropdown(null);
  };

  const filteredChats = chats.filter((chat) => {
    if (chat.archived && activeTab !== "All") return false;
    const matchesTab = activeTab === "All" ? true :
      activeTab === "Direct" ? chat.type === "direct" :
      activeTab === "Groups" ? chat.type === "group" :
      activeTab === "My Notes" ? chat.type === "notes" : true;
    const q = searchQuery.toLowerCase();
    const matchesSearch = chat.name.toLowerCase().includes(q) || chat.lastMessage.toLowerCase().includes(q);
    return matchesTab && matchesSearch;
  }).sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));

  return (
    <div className="workspace-chatlist">
      <div className="workspace-chatlist-header">
        <div className="chatlist-tabs">
          {tabs.map((tab) => (
            <button key={tab} className={`chatlist-tab ${activeTab === tab ? "active" : ""}`} onClick={() => setActiveTab(tab)}>
              {tab}
            </button>
          ))}
        </div>
        <div className="chatlist-search-row">
          <div className="chatlist-search-box">
            <IconSearch size={14} />
            <input type="text" placeholder="Search chats..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
          </div>
          <button className="chatlist-filter-btn"><IconSliders size={14} /></button>
        </div>
      </div>

      <div className="workspace-chat-items" ref={dropdownRef}>
        {filteredChats.length === 0 && <div className="chatlist-empty"><p>No chats found</p></div>}
        {filteredChats.map((chat) => (
          <div key={chat.id} className={`workspace-chat-item ${activeChatId === chat.id ? "active" : ""} ${chat.pinned ? "pinned" : ""} ${chat.muted ? "muted" : ""}`} onClick={() => onChatSelect(chat.id)}>
            <div className="chat-avatar-wrap">
              <img src={chat.avatar} alt={chat.name} className="workspace-chat-avatar" />
              {chat.online && <span className="workspace-online-dot" />}
              {chat.pinned && <span className="chat-pin-badge"><IconPin size={10} /></span>}
            </div>
            <div className="workspace-chat-meta">
              <div className="chat-meta-top">
                <strong>
                  {chat.name}
                  {chat.role && <span className="chat-role">{chat.role}</span>}
                  {chat.muted && <span className="chat-muted-icon">🔕</span>}
                </strong>
                <span className="chat-timestamp">{chat.time}</span>
              </div>
              <span className="chat-last-message">{chat.lastMessage}</span>
            </div>
            {chat.unread > 0 && <div className="workspace-unread">{chat.unread}</div>}

            <button className="chat-dropdown-trigger" onClick={(e) => { e.stopPropagation(); setOpenDropdown(openDropdown === chat.id ? null : chat.id); }}>
              <IconMoreVertical size={14} />
            </button>

            {openDropdown === chat.id && (
              <div className="chat-dropdown-menu">
                {dropdownOptions.map((opt, i) => (
                  <button key={i} className="chat-dropdown-item" onClick={(e) => { e.stopPropagation(); handleAction(chat.id, opt.action); }}>
                    <opt.icon size={14} />
                    <span>{opt.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default WorkspaceChatList;
import { useState, useRef, useEffect } from "react";

/* ===== Icons ===== */
const IconSearch = ({ size = 18 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>;
const IconPhone = ({ size = 18 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>;
const IconVideo = ({ size = 18 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 8-6 4 6 4V8Z"/><rect width="14" height="12" x="2" y="6" rx="2" ry="2"/></svg>;
const IconMoreVertical = ({ size = 18 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></svg>;
const IconPin = ({ size = 14 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" x2="12" y1="17" y2="22"/><path d="M5 17h14v-1.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V6h1a2 2 0 0 0 0-4H8a2 2 0 0 0 0 4h1v4.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24Z"/></svg>;
const IconX = ({ size = 14 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>;
const IconSmile = ({ size = 16 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/></svg>;
const IconReply = ({ size = 14 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 17 4 12 9 7"/><path d="M20 18v-2a4 4 0 0 0-4-4H4"/></svg>;
const IconForward = ({ size = 14 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 17 20 12 15 7"/><path d="M4 18v-2a4 4 0 0 1 4-4h12"/></svg>;
const IconBookmark = ({ size = 14 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>;
const IconPaperclip = ({ size = 20 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.49-8.49a4 4 0 0 1 5.66 5.66l-8.49 8.49a2 2 0 0 1-2.83-2.83l8.49-8.49"/></svg>;
const IconMic = ({ size = 20 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19c0 1.1.9 2 2 2h-4a2 2 0 0 0 2-2Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/><rect width="8" height="12" x="8" y="2" rx="4"/></svg>;
const IconSend = ({ size = 20 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" x2="11" y1="2" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>;
const IconBuilding = ({ size = 14 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M12 6h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M16 6h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/><path d="M8 6h.01"/><path d="M9 22v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3"/><rect width="16" height="20" x="4" y="2" rx="2"/></svg>;
const IconFileText = ({ size = 14 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>;
const IconThumbsUp = ({ size = 14 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 10v12"/><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2h0a3.13 3.13 0 0 1 3 3.88Z"/></svg>;
const IconCheck = ({ size = 12 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>;
const IconCheckDouble = ({ size = 12 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 7 17l-5-5"/><path d="m22 10-7.5 7.5L13 16"/></svg>;
const IconCheckDoubleGreen = ({ size = 12 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 7 17l-5-5"/><path d="m22 10-7.5 7.5L13 16"/></svg>;
const IconUser = ({ size = 14 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;
const IconShoppingCart = ({ size = 14 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 1 1.95-1.57l1.65-7.43H5.12"/></svg>;
const IconReceipt = ({ size = 14 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 17.5v-11"/></svg>;
const IconPackage = ({ size = 14 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>;
const IconCheckSquare2 = ({ size = 14 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 11 3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>;
const IconImage = ({ size = 14 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>;
const IconBold = ({ size = 14 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 4h8a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z"/><path d="M6 12h9a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z"/></svg>;
const IconItalic = ({ size = 14 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" x2="10" y1="4" y2="4"/><line x1="14" x2="5" y1="20" y2="20"/><line x1="15" x2="9" y1="4" y2="20"/></svg>;
const IconList = ({ size = 14 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="8" x2="21" y1="6" y2="6"/><line x1="8" x2="21" y1="12" y2="12"/><line x1="8" x2="21" y1="18" y2="18"/><line x1="3" x2="3.01" y1="6" y2="6"/><line x1="3" x2="3.01" y1="12" y2="12"/><line x1="3" x2="3.01" y1="18" y2="18"/></svg>;
const IconListOrdered = ({ size = 14 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="10" x2="21" y1="6" y2="6"/><line x1="10" x2="21" y1="12" y2="12"/><line x1="10" x2="21" y1="18" y2="18"/><path d="M4 6h1v4"/><path d="M4 10h2"/><path d="M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/></svg>;
const IconCode = ({ size = 14 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>;
const IconTrash = ({ size = 14 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>;
const IconLink = ({ size = 14 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>;
const IconBellOff = ({ size = 14 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/><path d="m2 2 20 20"/></svg>;
const IconArchive = ({ size = 14 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>;
const IconDownload = ({ size = 14 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>;

/* ===== Tick Renderer ===== */
const TickStatus = ({ status }) => {
  if (status === "sent") return <span className="tick-sent"><IconCheck size={10} /></span>;
  if (status === "delivered") return <span className="tick-delivered"><IconCheckDouble size={10} /></span>;
  if (status === "read") return <span className="tick-read"><IconCheckDouble size={10} /></span>;
  if (status === "actioned") return <span className="tick-actioned"><IconCheckDoubleGreen size={10} /></span>;
  return null;
};

/* ===== Smart Chip ===== */
const SmartChip = ({ type, title, subtitle }) => {
  const icons = { customer: <IconBuilding size={13} />, quotation: <IconFileText size={13} />, order: <IconShoppingCart size={13} />, invoice: <IconReceipt size={13} />, task: <IconCheckSquare2 size={13} /> };
  const colors = {
    customer: { bg: "#e0e7ff", text: "#4338ca", border: "#c7d2fe" },
    quotation: { bg: "#fef3c7", text: "#b45309", border: "#fde68a" },
    order: { bg: "#dcfce7", text: "#166534", border: "#bbf7d0" },
    invoice: { bg: "#fce7f3", text: "#be185d", border: "#fbcfe8" },
    task: { bg: "#e0f2fe", text: "#075985", border: "#bae6fd" },
  };
  const c = colors[type] || colors.customer;
  return (
    <div className="smart-chip" style={{ background: c.bg, borderColor: c.border, color: c.text }}>
      <span className="chip-icon">{icons[type] || icons.customer}</span>
      <div className="chip-info"><strong>{title}</strong><span>{subtitle}</span></div>
    </div>
  );
};

/* ===== Reply Block ===== */
const ReplyBlock = ({ sender, text }) => (
  <div className="reply-block">
    <div className="reply-line" />
    <div className="reply-content">
      <span className="reply-sender">{sender}</span>
      <span className="reply-text">{text}</span>
    </div>
  </div>
);

/* ===== Seen By ===== */
const SeenBy = ({ readers, expanded, onToggle }) => (
  <div className="seen-by-text" onClick={onToggle}>
    {expanded ? (
      <div className="seen-by-expanded">
        {readers.map((r, i) => <span key={i}>{r.name} {r.time}{i < readers.length - 1 ? " • " : ""}</span>)}
      </div>
    ) : (
      <span>Seen by {readers[0]?.name} • {readers[0]?.time}</span>
    )}
  </div>
);

/* ===== Message Dropdown Menu ===== */
const MessageMenu = ({ onReply, onForward, onBookmark, onDelete }) => (
  <div className="message-dropdown-menu">
    <button onClick={onReply}><IconReply size={14} /><span>Reply</span></button>
    <button><IconThumbsUp size={14} /><span>React</span></button>
    <button onClick={onForward}><IconForward size={14} /><span>Forward</span></button>
    <button onClick={onBookmark}><IconBookmark size={14} /><span>Save</span></button>
    <button onClick={onDelete}><IconTrash size={14} /><span>Delete</span></button>
  </div>
);

/* ===== Header Dropdown ===== */
const HeaderMenu = () => (
  <div className="header-dropdown-menu">
    <button><IconSearch size={14} /><span>Search Messages</span></button>
    <button><IconImage size={14} /><span>View Media</span></button>
    <button><IconPin size={14} /><span>Pinned Messages</span></button>
    <button><IconBellOff size={14} /><span>Mute Chat</span></button>
    <button><IconArchive size={14} /><span>Archive Chat</span></button>
    <button><IconDownload size={14} /><span>Export Chat</span></button>
    <button><IconBuilding size={14} /><span>Customer 360</span></button>
    <button><IconCheckSquare2 size={14} /><span>Create Task</span></button>
    <button><IconFileText size={14} /><span>Create Quotation</span></button>
  </div>
);

/* ===== Attachment Menu ===== */
const attachmentMenuItems = [
  { icon: IconUser, label: "Customer", color: "#6366f1" },
  { icon: IconFileText, label: "Quotation", color: "#f59e0b" },
  { icon: IconShoppingCart, label: "Sales Order", color: "#10b981" },
  { icon: IconReceipt, label: "Invoice", color: "#ec4899" },
  { icon: IconCheckSquare2, label: "Task", color: "#06b6d4" },
  { icon: IconImage, label: "Image", color: "#8b5cf6" },
  { icon: IconPackage, label: "File", color: "#64748b" },
];

/* ===== Mention Users ===== */
const mentionUsers = [
  { name: "Raj Ahlawat", role: "Owner" },
  { name: "Aashu", role: "Co-Owner" },
  { name: "Neha", role: "Accounts" },
  { name: "Amit", role: "Sales" },
  { name: "Karan", role: "Purchase" },
];

/* ===== Slash Commands ===== */
const slashCommands = [
  { command: "customer", label: "Link Customer", desc: "Search and attach a customer" },
  { command: "quotation", label: "Link Quotation", desc: "Attach a quotation record" },
  { command: "invoice", label: "Link Invoice", desc: "Attach an invoice record" },
  { command: "order", label: "Link Sales Order", desc: "Attach a sales order" },
  { command: "task", label: "Create Task", desc: "Convert message to a task" },
];

const slashEntities = {
  customer: ["Dev Traders", "ABC Enterprise", "Sharma Sports", "Global Mart", "Prime Distributors"],
  quotation: ["QT-2026-0018", "QT-2026-0017", "QT-2026-0015", "QT-2026-0012", "QT-2026-0010"],
  invoice: ["INV-0157", "INV-0156", "INV-0154", "INV-0150", "INV-0148"],
  order: ["SO-2026-0042", "SO-2026-0040", "SO-2026-0038", "SO-2026-0035", "SO-2026-0030"],
};

/* ===== Demo Data ===== */
const chatPartners = {
  1: { name: "Aashu", role: "Co-Owner", avatar: "https://ui-avatars.com/api/?name=Aashu&background=6366f1&color=fff", online: true },
  2: { name: "Accounts Team", role: "5 Members", avatar: "https://ui-avatars.com/api/?name=Accounts+Team&background=8b5cf6&color=fff", online: true },
  3: { name: "Sales Team", role: "8 Members", avatar: "https://ui-avatars.com/api/?name=Sales+Team&background=10b981&color=fff", online: false },
  4: { name: "Dev Traders", role: "Customer", avatar: "https://ui-avatars.com/api/?name=Dev+Traders&background=f59e0b&color=fff", online: false },
  5: { name: "My Notes", role: "Self", avatar: "https://ui-avatars.com/api/?name=My+Notes&background=f59e0b&color=fff", online: false },
};

const messagesData = [
  {
    id: 1, sender: "Raj Ahlawat", senderAvatar: "https://ui-avatars.com/api/?name=Raj+Ahlawat&background=6366f1&color=fff",
    text: "Aashu, Dev Traders has requested a quotation for the following items:\n• Cricket Kit – Premium\n• Bat – SS Gold\n• Ball – Leather",
    time: "10:15 AM", status: "actioned", own: true,
    linkedChips: [{ type: "customer", title: "Dev Traders", subtitle: "Customer" }],
    readers: [{ name: "Raj", time: "10:15 AM" }, { name: "Aashu", time: "10:16 AM" }],
  },
  { id: 2, sender: "Aashu (Co-Owner)", senderAvatar: "https://ui-avatars.com/api/?name=Aashu&background=6366f1&color=fff", text: "Okay, I will ask the accounts team to prepare it. Please share the expected delivery date.", time: "10:18 AM", status: "read", own: false },
  { id: 3, sender: "Raj Ahlawat", senderAvatar: "https://ui-avatars.com/api/?name=Raj+Ahlawat&background=6366f1&color=fff", text: "They need it by 18th June. Also, please check previous rates.", time: "10:19 AM", status: "read", own: true, readers: [{ name: "Aashu", time: "10:20 AM" }] },
  { id: 4, sender: "Aashu (Co-Owner)", senderAvatar: "https://ui-avatars.com/api/?name=Aashu&background=6366f1&color=fff", text: "Noted. Working on it.", time: "10:20 AM", status: "read", own: false, reactions: [{ emoji: "👍", count: 1 }] },
  { id: 5, sender: "Neha (Accounts)", senderAvatar: "https://ui-avatars.com/api/?name=Neha&background=ec4899&color=fff", text: "Quotation QT-2026-0018 has been created.", time: "10:32 AM", status: "read", own: false, isSystem: true, linkedChips: [{ type: "quotation", title: "QT-2026-0018", subtitle: "Quotation" }] },
  { id: 6, sender: "Raj Ahlawat", senderAvatar: "https://ui-avatars.com/api/?name=Raj+Ahlawat&background=6366f1&color=fff", text: "Great! Thank you.", time: "10:33 AM", status: "delivered", own: true, isQuickReply: true },
];

const pinnedMessages = [{ id: 1, text: "Meeting with CA on Saturday at 11 AM" }];

function renderFormattedText(text) {
  if (!text) return null;
  const lines = text.split("\n");
  return lines.map((line, i) => {
    let content = line;
    content = content.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    content = content.replace(/\*(.+?)\*/g, '<em>$1</em>');
    content = content.replace(/`(.+?)`/g, '<code>$1</code>');
    if (content.match(/^\s*\[([ x])\]\s*/)) {
      const checked = content.match(/^\s*\[x\]\s*/);
      const label = content.replace(/^\s*\[[ x]\]\s*/, '');
      return (
        <div key={i} className="checklist-item">
          <span className={`checklist-box ${checked ? "checked" : ""}`}>{checked ? "✓" : ""}</span>
          <span dangerouslySetInnerHTML={{ __html: label }} />
        </div>
      );
    }
    return <div key={i} dangerouslySetInnerHTML={{ __html: content }} />;
  });
}

function WorkspaceChatWindow({ activeChatId, composerMode, setComposerMode }) {
  const [messages, setMessages] = useState(messagesData);
  const [inputValue, setInputValue] = useState("");
  const [replyingTo, setReplyingTo] = useState(null);
  const [selectedChips, setSelectedChips] = useState([]);
  const [showAttachMenu, setShowAttachMenu] = useState(false);
  const [showHeaderMenu, setShowHeaderMenu] = useState(false);
  const [openMessageMenu, setOpenMessageMenu] = useState(null);
  const [expandedSeenBy, setExpandedSeenBy] = useState(null);
  const [showMentions, setShowMentions] = useState(false);
  const [mentionFilter, setMentionFilter] = useState("");
  const [showSlash, setShowSlash] = useState(false);
  const [slashFilter, setSlashFilter] = useState("");
  const [slashStep, setSlashStep] = useState(0);
  const [selectedSlashCmd, setSelectedSlashCmd] = useState(null);
  const [entityFilter, setEntityFilter] = useState("");
  const [mentionIndex, setMentionIndex] = useState(0);
  const [slashIndex, setSlashIndex] = useState(0);
  const [entityIndex, setEntityIndex] = useState(0);

  const messagesEndRef = useRef(null);
  const attachRef = useRef(null);
  const headerMenuRef = useRef(null);
  const textareaRef = useRef(null);
  const composerRef = useRef(null);

  const partner = chatPartners[activeChatId] || chatPartners[1];

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, activeChatId]);

  useEffect(() => {
    function handleClick(e) {
      if (attachRef.current && !attachRef.current.contains(e.target)) setShowAttachMenu(false);
      if (headerMenuRef.current && !headerMenuRef.current.contains(e.target)) setShowHeaderMenu(false);
      if (composerRef.current && !composerRef.current.contains(e.target)) { setShowMentions(false); setShowSlash(false); }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  useEffect(() => {
    const lastAt = inputValue.lastIndexOf("@");
    const lastSlash = inputValue.lastIndexOf("/");
    const lastSpace = inputValue.lastIndexOf(" ");

    if (lastAt > lastSpace && lastAt > lastSlash) {
      const filter = inputValue.slice(lastAt + 1);
      setMentionFilter(filter);
      setShowMentions(true);
      setShowSlash(false);
      setMentionIndex(0);
    } else if (lastSlash > lastSpace && lastSlash > lastAt && slashStep === 0) {
      const filter = inputValue.slice(lastSlash + 1);
      setSlashFilter(filter);
      setShowSlash(true);
      setShowMentions(false);
      setSlashIndex(0);
    } else if (slashStep === 1 && lastSlash > lastSpace) {
      const filter = inputValue.slice(lastSlash + 1).split("/").pop() || "";
      setEntityFilter(filter);
      setEntityIndex(0);
    } else {
      setShowMentions(false);
      if (slashStep === 0) setShowSlash(false);
    }
  }, [inputValue, slashStep]);

  useEffect(() => {
    if (composerMode === "task") {
      setInputValue(prev => prev ? prev : "[ ] ");
    } else if (composerMode === "mention") {
      setInputValue(prev => prev + "@");
      textareaRef.current?.focus();
    } else if (composerMode === "entity") {
      setInputValue(prev => prev + "/");
      textareaRef.current?.focus();
    }
  }, [composerMode]);

  const filteredMentions = mentionUsers.filter(u => u.name.toLowerCase().includes(mentionFilter.toLowerCase()));
  const filteredSlash = slashCommands.filter(s => s.command.includes(slashFilter.toLowerCase()) || s.label.toLowerCase().includes(slashFilter.toLowerCase()));
  const filteredEntities = slashStep === 1 && selectedSlashCmd ? (slashEntities[selectedSlashCmd] || []).filter(e => e.toLowerCase().includes(entityFilter.toLowerCase())) : [];

  const insertMention = (user) => {
    const lastAt = inputValue.lastIndexOf("@");
    const newVal = inputValue.slice(0, lastAt) + "@" + user.name + " ";
    setInputValue(newVal);
    setShowMentions(false);
    textareaRef.current?.focus();
  };

  const insertSlash = (cmd) => {
    const lastSlash = inputValue.lastIndexOf("/");
    const newVal = inputValue.slice(0, lastSlash) + "/" + cmd.command;
    setInputValue(newVal + "/");
    setSelectedSlashCmd(cmd.command);
    setSlashStep(1);
    setShowSlash(false);
    textareaRef.current?.focus();
  };

  const insertEntity = (entity) => {
    const lastSlash = inputValue.lastIndexOf("/");
    const beforeSlash = inputValue.slice(0, lastSlash);
    const cmd = selectedSlashCmd;
    const typeMap = { customer: "customer", quotation: "quotation", invoice: "invoice", order: "order" };
    const newVal = beforeSlash + " ";
    setInputValue(newVal);
    setSelectedChips(prev => [...prev, { type: typeMap[cmd] || "customer", title: entity, subtitle: cmd.charAt(0).toUpperCase() + cmd.slice(1), color: "#6366f1" }]);
    setSlashStep(0);
    setSelectedSlashCmd(null);
    setShowSlash(false);
    textareaRef.current?.focus();
  };

  const handleKeyDown = (e) => {
    if (showMentions) {
      if (e.key === "ArrowDown") { e.preventDefault(); setMentionIndex(i => Math.min(i + 1, filteredMentions.length - 1)); return; }
      if (e.key === "ArrowUp") { e.preventDefault(); setMentionIndex(i => Math.max(i - 1, 0)); return; }
      if (e.key === "Enter" || e.key === "Tab") { e.preventDefault(); insertMention(filteredMentions[mentionIndex]); return; }
      if (e.key === "Escape") { setShowMentions(false); return; }
    }
    if (showSlash && slashStep === 0) {
      if (e.key === "ArrowDown") { e.preventDefault(); setSlashIndex(i => Math.min(i + 1, filteredSlash.length - 1)); return; }
      if (e.key === "ArrowUp") { e.preventDefault(); setSlashIndex(i => Math.max(i - 1, 0)); return; }
      if (e.key === "Enter" || e.key === "Tab") { e.preventDefault(); insertSlash(filteredSlash[slashIndex]); return; }
      if (e.key === "Escape") { setShowSlash(false); return; }
    }
    if (slashStep === 1) {
      if (e.key === "ArrowDown") { e.preventDefault(); setEntityIndex(i => Math.min(i + 1, filteredEntities.length - 1)); return; }
      if (e.key === "ArrowUp") { e.preventDefault(); setEntityIndex(i => Math.max(i - 1, 0)); return; }
      if (e.key === "Enter" || e.key === "Tab") { e.preventDefault(); insertEntity(filteredEntities[entityIndex]); return; }
      if (e.key === "Escape") { setSlashStep(0); setSelectedSlashCmd(null); return; }
    }
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); return; }
    if ((e.ctrlKey || e.metaKey) && e.key === "b") { e.preventDefault(); wrapSelection("**", "**"); }
    if ((e.ctrlKey || e.metaKey) && e.key === "i") { e.preventDefault(); wrapSelection("*", "*"); }
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === "7") { e.preventDefault(); insertAtCursor("1. "); }
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === "8") { e.preventDefault(); insertAtCursor("• "); }
    if ((e.ctrlKey || e.metaKey) && e.key === "k") { e.preventDefault(); wrapSelection("[", "](url)"); }
  };

  const wrapSelection = (before, after) => {
    const el = textareaRef.current;
    if (!el) return;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const selected = inputValue.slice(start, end);
    const newVal = inputValue.slice(0, start) + before + selected + after + inputValue.slice(end);
    setInputValue(newVal);
    setTimeout(() => { el.selectionStart = start + before.length; el.selectionEnd = end + before.length; el.focus(); }, 0);
  };

  const insertAtCursor = (text) => {
    const el = textareaRef.current;
    if (!el) return;
    const start = el.selectionStart;
    const newVal = inputValue.slice(0, start) + text + inputValue.slice(start);
    setInputValue(newVal);
    setTimeout(() => { el.selectionStart = el.selectionEnd = start + text.length; el.focus(); }, 0);
  };

  const handleSend = () => {
    if (!inputValue.trim() && selectedChips.length === 0) return;
    const newMsg = {
      id: Date.now(), sender: "Raj Ahlawat", senderAvatar: "https://ui-avatars.com/api/?name=Raj+Ahlawat&background=6366f1&color=fff",
      text: inputValue, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      status: "sent", own: true,
      linkedChips: selectedChips.length > 0 ? [...selectedChips] : undefined,
      replyTo: replyingTo ? { sender: replyingTo.sender, text: replyingTo.text.slice(0, 60) } : undefined,
    };
    setMessages(prev => [...prev, newMsg]);
    setInputValue(""); setReplyingTo(null); setSelectedChips([]); setComposerMode(null);
    setTimeout(() => setMessages(prev => prev.map(m => m.id === newMsg.id ? { ...m, status: "delivered" } : m)), 1000);
  };

  const addChip = (chip) => { setSelectedChips(prev => [...prev, chip]); setShowAttachMenu(false); };
  const removeChip = (idx) => setSelectedChips(prev => prev.filter((_, i) => i !== idx));

  return (
    <div className="workspace-chat-window-inner">
      <div className="workspace-chat-header">
        <div className="chat-header-left">
          <img src={partner.avatar} alt={partner.name} className="chat-header-avatar" />
          <div className="chat-header-info">
            <h3>{partner.name}{partner.role && <span className="chat-header-role">{partner.role}</span>}</h3>
            <span className={`chat-header-status ${partner.online ? "online" : ""}`}>{partner.online ? "● Online" : "Offline"}</span>
          </div>
        </div>
        <div className="chat-header-actions" ref={headerMenuRef}>
          <button className="chat-header-btn" title="Search"><IconSearch size={18} /></button>
          <button className="chat-header-btn" title="Voice Call"><IconPhone size={18} /></button>
          <button className="chat-header-btn" title="Video Call"><IconVideo size={18} /></button>
          <button className={`chat-header-btn ${showHeaderMenu ? "active" : ""}`} title="More" onClick={() => setShowHeaderMenu(!showHeaderMenu)}><IconMoreVertical size={18} /></button>
          {showHeaderMenu && <HeaderMenu />}
        </div>
      </div>

      {pinnedMessages.length > 0 && (
        <div className="workspace-pinned-bar">
          <div className="pinned-content"><IconPin size={14} /><span className="pinned-label">Pinned:</span><span className="pinned-text">{pinnedMessages[0].text}</span></div>
          <div className="pinned-actions"><button className="pinned-viewall">View all</button><button className="pinned-close"><IconX size={14} /></button></div>
        </div>
      )}

      <div className="workspace-messages">
        <div className="message-date-separator"><span>Today</span></div>
        {messages.map((message) => (
          <div key={message.id} className={`workspace-message ${message.own ? "own" : ""} ${message.isSystem ? "system" : ""} ${message.isQuickReply ? "quick-reply" : ""}`}>
            {!message.own && <img src={message.senderAvatar} alt={message.sender} className="message-avatar" />}
            <div className="message-content">
              {!message.own && !message.isSystem && <div className="workspace-sender">{message.sender}</div>}
              <div className="message-bubble-wrap">
                <div className={`workspace-bubble ${message.isSystem ? "system-bubble" : ""}`}>
                  {message.replyTo && <ReplyBlock sender={message.replyTo.sender} text={message.replyTo.text} />}
                  <div className="message-text">{renderFormattedText(message.text)}</div>
                  {message.linkedChips && message.linkedChips.length > 0 && (
                    <div className="message-chips-row">
                      {message.linkedChips.map((chip, i) => <SmartChip key={i} type={chip.type} title={chip.title} subtitle={chip.subtitle} />)}
                    </div>
                  )}
                </div>
                <button className="message-menu-trigger" onClick={() => setOpenMessageMenu(openMessageMenu === message.id ? null : message.id)}>
                  <IconMoreVertical size={14} />
                </button>
                {openMessageMenu === message.id && (
                  <MessageMenu
                    onReply={() => { setReplyingTo(message); setOpenMessageMenu(null); }}
                    onForward={() => setOpenMessageMenu(null)}
                    onBookmark={() => setOpenMessageMenu(null)}
                    onDelete={() => { setMessages(prev => prev.filter(m => m.id !== message.id)); setOpenMessageMenu(null); }}
                  />
                )}
              </div>
              <div className="message-meta-row">
                {message.reactions && message.reactions.length > 0 && (
                  <div className="message-reactions">
                    {message.reactions.map((r, i) => <span key={i} className="reaction-badge">{r.emoji} {r.count}</span>)}
                  </div>
                )}
                <div className="message-time-tick">
                  <span className="message-time">{message.time}</span>
                  {message.own && <TickStatus status={message.status} />}
                </div>
              </div>
              {message.own && message.readers && message.readers.length > 0 && (
                <SeenBy readers={message.readers} expanded={expandedSeenBy === message.id} onToggle={() => setExpandedSeenBy(expandedSeenBy === message.id ? null : message.id)} />
              )}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="workspace-composer" ref={composerRef}>
        <div className="composer-toolbar">
          <button onClick={() => wrapSelection("**", "**")} title="Bold (Ctrl+B)"><IconBold size={14} /></button>
          <button onClick={() => wrapSelection("*", "*")} title="Italic (Ctrl+I)"><IconItalic size={14} /></button>
          <button onClick={() => insertAtCursor("1. ")} title="Numbered List (Ctrl+Shift+7)"><IconListOrdered size={14} /></button>
          <button onClick={() => insertAtCursor("• ")} title="Bullet List (Ctrl+Shift+8)"><IconList size={14} /></button>
          <button onClick={() => wrapSelection("`", "`")} title="Code"><IconCode size={14} /></button>
          <button onClick={() => setInputValue(prev => prev + "[ ] ")} title="Checklist"><IconCheckSquare2 size={14} /></button>
          <div className="toolbar-divider" />
          <button onClick={() => setInputValue(prev => prev + "@")} title="Mention @"><IconUser size={14} /></button>
          <button onClick={() => setInputValue(prev => prev + "/")} title="Link Entity /"><IconLink size={14} /></button>
        </div>

        {replyingTo && (
          <div className="composer-reply-preview">
            <div className="composer-reply-content"><ReplyBlock sender={replyingTo.sender} text={replyingTo.text} /></div>
            <button className="composer-reply-close" onClick={() => setReplyingTo(null)}><IconX size={14} /></button>
          </div>
        )}

        {selectedChips.length > 0 && (
          <div className="composer-chips-row">
            {selectedChips.map((chip, i) => (
              <div key={i} className="composer-chip" style={{ background: (chip.color || "#6366f1") + "20", color: chip.color || "#6366f1", borderColor: (chip.color || "#6366f1") + "40" }}>
                <span>{chip.title}</span><button onClick={() => removeChip(i)}><IconX size={10} /></button>
              </div>
            ))}
          </div>
        )}

        <div className="workspace-input-bar">
          <div className="attach-wrap" ref={attachRef}>
            <button className="workspace-attach-btn" onClick={() => setShowAttachMenu(!showAttachMenu)}><IconPaperclip size={20} /></button>
            {showAttachMenu && (
              <div className="attach-menu">
                {attachmentMenuItems.map((item, i) => (
                  <button key={i} className="attach-menu-item" onClick={() => addChip({ type: item.label.toLowerCase().replace(/\s/g, ""), title: item.label, subtitle: "Attach", color: item.color })}>
                    <span className="attach-menu-icon" style={{ color: item.color }}><item.icon size={16} /></span>
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="workspace-input-wrap">
            <textarea
              ref={textareaRef}
              placeholder={replyingTo ? "Reply to message..." : "Type a message... Use @ to mention, / to link entity"}
              className="workspace-message-input"
              rows={1}
              value={inputValue}
              onChange={(e) => { setInputValue(e.target.value); e.target.style.height = "auto"; e.target.style.height = e.target.scrollHeight + "px"; }}
              onKeyDown={handleKeyDown}
            />
            <button className="workspace-emoji-btn"><IconSmile size={18} /></button>
          </div>

          <button className="workspace-voice-btn"><IconMic size={20} /></button>
          <button className="workspace-send-btn" onClick={handleSend}><IconSend size={20} /></button>
        </div>

        {showMentions && filteredMentions.length > 0 && (
          <div className="mention-dropdown">
            {filteredMentions.map((u, i) => (
              <div key={i} className={`mention-item ${i === mentionIndex ? "active" : ""}`} onClick={() => insertMention(u)}>
                <div className="mention-avatar">{u.name.charAt(0)}</div>
                <div className="mention-info"><strong>{u.name}</strong><span>{u.role}</span></div>
              </div>
            ))}
          </div>
        )}

        {showSlash && slashStep === 0 && filteredSlash.length > 0 && (
          <div className="slash-dropdown">
            {filteredSlash.map((s, i) => (
              <div key={i} className={`slash-item ${i === slashIndex ? "active" : ""}`} onClick={() => insertSlash(s)}>
                <span className="slash-cmd">/{s.command}</span>
                <span className="slash-label">{s.label}</span>
                <span className="slash-desc">{s.desc}</span>
              </div>
            ))}
          </div>
        )}

        {slashStep === 1 && filteredEntities.length > 0 && (
          <div className="slash-dropdown">
            {filteredEntities.map((e, i) => (
              <div key={i} className={`slash-item ${i === entityIndex ? "active" : ""}`} onClick={() => insertEntity(e)}>
                <span className="slash-label">{e}</span>
                <span className="slash-desc">{selectedSlashCmd}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default WorkspaceChatWindow;
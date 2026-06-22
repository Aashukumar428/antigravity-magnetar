import { useState, useEffect, useRef } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import WorkspaceChatList from "../components/WorkspaceChatList";
import WorkspaceChatWindow from "../components/WorkspaceChatWindow";
import WorkspaceContextPanel from "../components/WorkspaceContextPanel";

/* ===== Icons ===== */
const IconSearch = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
);
const IconBell = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>
);
const IconMoon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
);
const IconSun = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
);
const IconMaximize = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 3 6 6-6 6"/><path d="m9 3-6 6 6 6"/></svg>
);
const IconMinimize = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m4 14 6-6-6-6"/><path d="m20 10-6 6 6 6"/></svg>
);
const IconChevronDown = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
);
const IconMessage = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>
);
const IconCheckDouble = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 7 17l-5-5"/><path d="m22 10-7.5 7.5L13 16"/></svg>
);
const IconPaperclip = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.49-8.49a4 4 0 0 1 5.66 5.66l-8.49 8.49a2 2 0 0 1-2.83-2.83l8.49-8.49"/></svg>
);
const IconAt = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"/></svg>
);
const IconCheckSquare = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 11 3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
);
const IconShield = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
);
const IconBookmark = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>
);
const IconLink = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
);
const IconActivity = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/></svg>
);
const IconHelp = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg>
);
const IconX = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
);
const IconCommand = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3"/></svg>
);
const IconZap = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
);
const IconMention = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
);
const IconFile = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>
);

const features = [
  { icon: IconMessage, label: "Real-time Messaging", active: true, action: "message" },
  { icon: IconCheckDouble, label: "Read Receipts", action: "receipts" },
  { icon: IconPaperclip, label: "File Sharing", action: "file" },
  { icon: IconAt, label: "Mentions", action: "mention" },
  { icon: IconCheckSquare, label: "Tasks & Todos", action: "task" },
  { icon: IconShield, label: "Approvals", action: "approval" },
  { icon: IconBookmark, label: "Self Notes", action: "note" },
  { icon: IconLink, label: "Entity Linking", action: "entity" },
  { icon: IconActivity, label: "Activity Timeline", action: "timeline" },
];


const learnItems = [
  { kbd: "Ctrl + K", desc: "Open Global Search" },
  { kbd: "@", desc: "Mention a user or team" },
  { kbd: "/", desc: "Link Customer, Quotation, Invoice, etc." },
  { kbd: "Ctrl + B", desc: "Bold text" },
  { kbd: "Ctrl + I", desc: "Italic text" },
  { kbd: "Ctrl + Shift + 7", desc: "Numbered list" },
  { kbd: "Ctrl + Shift + 8", desc: "Bullet list" },
  { kbd: "Ctrl + Enter", desc: "Send message" },
  { kbd: "Esc", desc: "Close panels / menus" },
];

function useClickOutside(ref, onClickOutside) {
  useEffect(() => {
    function handleClick(e) { if (ref.current && !ref.current.contains(e.target)) onClickOutside(); }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [ref, onClickOutside]);
}

function WorkspacePage() {
  const [activeChatId, setActiveChatId] = useState(1);
  const [showLearn, setShowLearn] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [composerMode, setComposerMode] = useState(null);

  const learnRef = useRef(null);

  useClickOutside(learnRef, () => setShowLearn(false));

  useEffect(() => {
  const handler = (e) => {
    if (e.key === "Escape") {
      setShowLearn(false);
    }
  };

  window.addEventListener("keydown", handler);

  return () =>
    window.removeEventListener(
      "keydown",
      handler
    );
}, []);

  return (
    <DashboardLayout>
      <div className={`workspace-shell ${darkMode ? "dark" : ""} ${focusMode ? "focus-mode" : ""}`}>

        <div className="workspace-page">
          <div className={`workspace-chat-list ${focusMode ? "hidden" : ""}`}>
            <WorkspaceChatList activeChatId={activeChatId} onChatSelect={setActiveChatId} />
          </div>
          <div className="workspace-chat-window">
            <WorkspaceChatWindow activeChatId={activeChatId} composerMode={composerMode} setComposerMode={setComposerMode} />
          </div>
          <div className={`workspace-context-panel ${focusMode ? "hidden" : ""}`}>
            <WorkspaceContextPanel activeChatId={activeChatId} />
          </div>
        </div>

        <div className="workspace-feature-bar">
          {features.map((f, idx) => (
            <div key={idx} className={`feature-item ${f.active ? "active" : ""} ${composerMode === f.action ? "pressed" : ""}`} onClick={() => setComposerMode(composerMode === f.action ? null : f.action)}>
              <f.icon size={14} />
              <span>{f.label}</span>
            </div>
          ))}
          <div className="feature-divider" />
          <div className={`feature-item ${showLearn ? "pressed" : ""}`} onClick={() => setShowLearn(!showLearn)} ref={learnRef}>
            <IconHelp size={14} />
            <span>Learn</span>
            {showLearn && (
              <div className="learn-popup" onClick={(e) => e.stopPropagation()}>
                <div className="learn-header">
                  <IconZap size={14} />
                  <strong>Keyboard Shortcuts</strong>
                  <button className="learn-close" onClick={() => setShowLearn(false)}><IconX size={12} /></button>
                </div>
                <div className="learn-list">
                  {learnItems.map((item, i) => (
                    <div key={i} className="learn-row">
                      <kbd>{item.kbd}</kbd>
                      <span>{item.desc}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </DashboardLayout>
  );
}

export default WorkspacePage;
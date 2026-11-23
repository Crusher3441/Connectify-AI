import { useState, useEffect } from "react";
import { useMediaQuery } from "@mui/material";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Badge from "@mui/material/Badge";
import styles from "../../styles/sidebar.module.css";

const TABS_BASE = [
  { id: "chat", label: "Chat" },
  { id: "people", label: "People" },
  { id: "polls", label: "Polls" },
  { id: "transcript", label: "Transcript" },
];

export default function Sidebar({
  active,
  onChange,
  isOwner = false,
  badges = {},
  panels = {},
}) {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const [isOpen, setIsOpen] = useState(!isMobile);

  // Reopen automatically when resizing back to desktop
  useEffect(() => {
    if (!isMobile) setIsOpen(true);
  }, [isMobile]);

  const tabs = isOwner
    ? [...TABS_BASE, { id: "attendance", label: "Attendance" }]
    : TABS_BASE;

  return (
    <>
      {/* Toggle button — top right of screen */}
      <button
        className={styles.toggleBtn}
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Hide sidebar" : "Show sidebar"}
        aria-expanded={isOpen}
      >
        {isOpen ? "‹" : "›"}
      </button>

      {/* Mobile backdrop — closes sidebar when tapped */}
      {isMobile && isOpen && (
        <div className={styles.backdrop} onClick={() => setIsOpen(false)} />
      )}

      <aside
        className={`${styles.sidebar} ${!isOpen ? styles.collapsed : ""} ${
          isMobile && isOpen ? styles.mobileOpen : ""
        }`}
      >
        {/* Mobile-only close header */}
        {isMobile && isOpen && (
          <div className={styles.mobileHeader}>
            <button
              className={styles.mobileClose}
              onClick={() => setIsOpen(false)}
              aria-label="Close sidebar"
            >
              ✕
            </button>
          </div>
        )}

        <Tabs
          value={active}
          onChange={(_, next) => onChange(next)}
          variant="scrollable"
          className={styles.tabs}
          sx={{
            // unselected tabs
            "& .MuiTab-root": { color: "#fff !important" },
            // selected tab
            // "& .MuiTab-root.Mui-selected": { color: "#b84040 !important" },
          }}
        >
          {tabs.map((t) => (
            <Tab
              key={t.id}
              value={t.id}
              disableRipple
              label={
                <Badge color="error" badgeContent={badges[t.id] || 0} max={99}>
                  {t.label}
                </Badge>
              }
            />
          ))}
        </Tabs>
        <div className={styles.panel}>{panels[active] || null}</div>
      </aside>
    </>
  );
}

import { useApp } from "../context/AppContext";

export default function Layout({ nav, page, title, subtitle, topbarRight, onAvatarClick, children }) {
  const { user, logout } = useApp();

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-logo">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 11l19-9-9 19-2-8-8-2z"/>
          </svg>
          <span>DishDash</span>
        </div>
        <div className="sidebar-user">{user?.role?.toUpperCase()}</div>

        <nav style={{ flex: 1 }}>
          {nav.map(section => (
            <div key={section.label}>
              <div className="sidebar-section">{section.label}</div>
              {section.items.map(item => (
                <button
                  key={item.key}
                  className={`nav-item ${page === item.key ? "active" : ""}`}
                  onClick={item.onClick}
                >
                  <span className="nav-icon">{item.icon}</span>
                  <span>{item.label}</span>
                  {item.badge ? (
                    <span style={{ marginLeft: "auto", background: "var(--brand)", color: "white", borderRadius: 20, padding: "1px 7px", fontSize: 11, fontWeight: 700 }}>
                      {item.badge}
                    </span>
                  ) : null}
                </button>
              ))}
            </div>
          ))}
        </nav>

        <hr className="sidebar-divider" />
        <div style={{ padding: "0 8px" }}>
          <button className="nav-item" onClick={logout}>
            <span className="nav-icon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/>
                <polyline points="16 17 21 12 16 7"/>
                <line x1="21" y1="12" x2="9" y2="12"/>
              </svg>
            </span>
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <div className="main-area">
        <div className="topbar">
          <div className="topbar-titles">
            <div className="page-title">{title}</div>
            {subtitle && <div className="page-subtitle">{subtitle}</div>}
          </div>
          {topbarRight}
          <button
            onClick={onAvatarClick}
            style={{ display: "flex", alignItems: "center", gap: 10, marginLeft: 12, background: "none", border: "none", cursor: onAvatarClick ? "pointer" : "default", padding: "6px 10px", borderRadius: "var(--radius-sm)", transition: "background 0.15s" }}
            onMouseEnter={e => { if (onAvatarClick) e.currentTarget.style.background = "var(--surface)"; }}
            onMouseLeave={e => e.currentTarget.style.background = "none"}
          >
            <div className="avatar">{user?.avatar}</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "var(--slate-900)", textAlign: "left" }}>
              {user?.name}
              {onAvatarClick && <div style={{ fontSize: 11, color: "var(--slate-400)", fontWeight: 400 }}>View profile</div>}
            </div>
          </button>
        </div>
        <div className="page-body">{children}</div>
      </div>
    </div>
  );
}

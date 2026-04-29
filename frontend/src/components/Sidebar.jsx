import React from 'react';

const NAV_ITEMS = [
  { icon: '◈', label: 'Dashboard',   active: false },
  { icon: '◉', label: 'Attribution', active: true  },
  { icon: '◎', label: 'Projets',     active: false },
  { icon: '◇', label: 'Étudiants',   active: false },
  { icon: '◆', label: 'Tuteurs',     active: false },
  { icon: '○', label: 'Rapports',    active: false },
];

export default function Sidebar() {
  return (
    <aside style={s.sidebar}>
      {/* Logo */}
      <div style={s.logo}>
        <div style={s.logoMark}>
          <span style={s.logoSymbol}>⬡</span>
        </div>
        <div>
          <div style={s.logoTitle}>PFE</div>
          <div style={s.logoSub}>FST-SBZ</div>
        </div>
      </div>

      {/* Divider */}
      <div style={s.divider} />

      {/* Nav */}
      <nav style={s.nav}>
        <div style={s.navLabel}>NAVIGATION</div>
        {NAV_ITEMS.map((item) => (
          <div key={item.label} style={item.active ? s.navItemActive : s.navItem}>
            <span style={s.navIcon}>{item.icon}</span>
            <span>{item.label}</span>
            {item.active && <div style={s.activeBar} />}
          </div>
        ))}
      </nav>

      {/* Bottom */}
      <div style={s.bottom}>
        <div style={s.divider} />
        <div style={s.userChip}>
          <div style={s.userAvatar}>CO</div>
          <div>
            <div style={s.userName}>Coordinator</div>
            <div style={s.userRole}>Administrateur</div>
          </div>
        </div>
      </div>
    </aside>
  );
}

const s = {
  sidebar: {
    width: 220,
    minWidth: 220,
    background: 'var(--bg-surface)',
    borderRight: '1px solid var(--border-subtle)',
    display: 'flex',
    flexDirection: 'column',
    padding: '28px 0',
    position: 'sticky',
    top: 0,
    height: '100vh',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: '0 24px 0',
    marginBottom: 4,
  },
  logoMark: {
    width: 38,
    height: 38,
    background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
    borderRadius: 10,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  logoSymbol: { fontSize: 18, color: '#fff' },
  logoTitle: {
    fontFamily: 'var(--font-display)',
    fontWeight: 800,
    fontSize: 17,
    color: 'var(--text-primary)',
    letterSpacing: '0.05em',
  },
  logoSub: {
    fontSize: 10,
    color: 'var(--text-muted)',
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    marginTop: -2,
  },
  divider: {
    height: 1,
    background: 'var(--border-subtle)',
    margin: '20px 24px',
  },
  nav: { flex: 1, padding: '0 12px' },
  navLabel: {
    fontSize: 9,
    fontWeight: 600,
    letterSpacing: '0.15em',
    color: 'var(--text-muted)',
    padding: '0 12px',
    marginBottom: 8,
  },
  navItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '10px 12px',
    borderRadius: 'var(--radius-md)',
    cursor: 'pointer',
    color: 'var(--text-muted)',
    fontSize: 13.5,
    fontWeight: 400,
    position: 'relative',
    transition: 'var(--transition-fast)',
    marginBottom: 2,
  },
  navItemActive: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '10px 12px',
    borderRadius: 'var(--radius-md)',
    cursor: 'pointer',
    color: 'var(--text-primary)',
    fontSize: 13.5,
    fontWeight: 500,
    position: 'relative',
    background: 'var(--bg-elevated)',
    marginBottom: 2,
  },
  navIcon: { fontSize: 14, opacity: 0.9, width: 16, textAlign: 'center' },
  activeBar: {
    position: 'absolute',
    right: 0,
    top: '50%',
    transform: 'translateY(-50%)',
    width: 3,
    height: 18,
    background: 'var(--accent-primary)',
    borderRadius: '2px 0 0 2px',
  },
  bottom: { padding: '0 12px' },
  userChip: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '8px 12px',
    borderRadius: 'var(--radius-md)',
    background: 'var(--bg-elevated)',
  },
  userAvatar: {
    width: 32,
    height: 32,
    borderRadius: 8,
    background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-cyan))',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 11,
    fontWeight: 700,
    color: '#fff',
    flexShrink: 0,
  },
  userName: { fontSize: 13, fontWeight: 500, color: 'var(--text-primary)' },
  userRole: { fontSize: 10, color: 'var(--text-muted)', marginTop: 1 },
};

import React from 'react';

const CONFIG = {
  'proposé':   { bg: 'rgba(245,158,11,0.12)', color: '#f59e0b', dot: '#f59e0b', label: 'Proposé'   },
  'validé':    { bg: 'rgba(16,185,129,0.12)',  color: '#10b981', dot: '#10b981', label: 'Validé'    },
  'en cours':  { bg: 'rgba(34,211,238,0.12)',  color: '#22d3ee', dot: '#22d3ee', label: 'En cours'  },
  'soutenu':   { bg: 'rgba(167,139,250,0.12)', color: '#a78bfa', dot: '#a78bfa', label: 'Soutenu'   },
  'assigned':  { bg: 'rgba(16,185,129,0.12)',  color: '#10b981', dot: '#10b981', label: 'Assigné'   },
};

export default function StatusBadge({ status }) {
  const c = CONFIG[status] || CONFIG['proposé'];
  return (
    <span style={{ ...s.badge, background: c.bg, color: c.color }}>
      <span style={{ ...s.dot, background: c.dot }} />
      {c.label}
    </span>
  );
}

const s = {
  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 5,
    padding: '3px 9px',
    borderRadius: 99,
    fontSize: 11,
    fontWeight: 500,
    letterSpacing: '0.02em',
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: '50%',
    flexShrink: 0,
  },
};

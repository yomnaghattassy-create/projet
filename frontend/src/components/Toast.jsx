import React, { useEffect } from 'react';

export default function Toast({ message, type = 'success', onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 4000);
    return () => clearTimeout(t);
  }, [onClose]);

  const isSuccess = type === 'success';

  return (
    <div style={s.wrapper}>
      <div style={{ ...s.toast, borderColor: isSuccess ? 'var(--accent-emerald)' : 'var(--accent-rose)' }}>
        <span style={{ ...s.icon, color: isSuccess ? 'var(--accent-emerald)' : 'var(--accent-rose)' }}>
          {isSuccess ? '✓' : '✕'}
        </span>
        <div style={s.content}>
          <div style={s.title}>{isSuccess ? 'Succès' : 'Erreur'}</div>
          <div style={s.msg}>{message}</div>
        </div>
        <button style={s.close} onClick={onClose}>✕</button>
      </div>
    </div>
  );
}

const s = {
  wrapper: {
    position: 'fixed',
    bottom: 28,
    right: 28,
    zIndex: 9999,
    animation: 'fadeUp 0.3s ease both',
  },
  toast: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: 14,
    background: 'var(--bg-elevated)',
    border: '1px solid',
    borderRadius: 'var(--radius-md)',
    padding: '16px 18px',
    minWidth: 300,
    maxWidth: 380,
    boxShadow: 'var(--shadow-lg)',
  },
  icon: {
    width: 24,
    height: 24,
    borderRadius: '50%',
    border: '1.5px solid currentColor',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 12,
    fontWeight: 700,
    flexShrink: 0,
    marginTop: 1,
  },
  content: { flex: 1 },
  title: { fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 2 },
  msg:   { fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5 },
  close: {
    background: 'none',
    border: 'none',
    color: 'var(--text-muted)',
    cursor: 'pointer',
    fontSize: 12,
    padding: 2,
    lineHeight: 1,
    flexShrink: 0,
  },
};

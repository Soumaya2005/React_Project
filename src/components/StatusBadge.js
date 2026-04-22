import React from 'react';
import { Box } from '@mui/material';

const config = {
  'En attente': {
    bg: '#fffbeb',
    color: '#d97706',
    border: '#fde68a',
    dot: '#f59e0b',
    label: 'En attente',
  },
  'Payée': {
    bg: '#f0fdf4',
    color: '#059669',
    border: '#bbf7d0',
    dot: '#10b981',
    label: 'Payée',
  },
  'Rejetée': {
    bg: '#fef2f2',
    color: '#dc2626',
    border: '#fecaca',
    dot: '#ef4444',
    label: 'Rejetée',
  },
  'Validée': {
    bg: '#f5f3ff',
    color: '#7c3aed',
    border: '#ddd6fe',
    dot: '#8b5cf6',
    label: 'Validée',
  },
  'En cours': {
    bg: '#eff6ff',
    color: '#2563eb',
    border: '#bfdbfe',
    dot: '#3b82f6',
    label: 'En cours',
  },
  'Brouillon': {
    bg: '#f9fafb',
    color: '#6b7280',
    border: '#e5e7eb',
    dot: '#9ca3af',
    label: 'Brouillon',
  },
};

const StatusBadge = ({ status }) => {
  const style = config[status] || {
    bg: '#f9fafb',
    color: '#6b7280',
    border: '#e5e7eb',
    dot: '#9ca3af',
    label: status,
  };

  return (
    <Box
      component="span"
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '5px',
        px: 1.2,
        py: 0.4,
        borderRadius: '8px',
        backgroundColor: style.bg,
        border: `1px solid ${style.border}`,
        color: style.color,
        fontWeight: 600,
        fontSize: '0.73rem',
        whiteSpace: 'nowrap',
        letterSpacing: 0.2,
      }}
    >
      <Box
        sx={{
          width: 6,
          height: 6,
          borderRadius: '50%',
          backgroundColor: style.dot,
          flexShrink: 0,
        }}
      />
      {style.label}
    </Box>
  );
};

export default StatusBadge;

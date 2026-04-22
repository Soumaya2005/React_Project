import React from 'react';
import { Box, Card, CardContent, Typography } from '@mui/material';
import { TrendingUp, TrendingDown } from '@mui/icons-material';

const gradients = {
  primary: 'linear-gradient(135deg, #7c3aed 0%, #a855f7 100%)',
  secondary: 'linear-gradient(135deg, #ec4899 0%, #f472b6 100%)',
  success: 'linear-gradient(135deg, #10b981 0%, #34d399 100%)',
  warning: 'linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)',
  error: 'linear-gradient(135deg, #ef4444 0%, #f87171 100%)',
  info: 'linear-gradient(135deg, #8b5cf6 0%, #a78bfa 100%)',
};

const bgGradients = {
  primary: 'linear-gradient(135deg, #f5f3ff 0%, #ede9fe 100%)',
  secondary: 'linear-gradient(135deg, #fdf2f8 0%, #fce7f3 100%)',
  success: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)',
  warning: 'linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%)',
  error: 'linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%)',
  info: 'linear-gradient(135deg, #faf5ff 0%, #f3e8ff 100%)',
};

const StatCard = ({ title, value, icon, color = 'primary', trend }) => {
  return (
    <Card
      sx={{
        height: '100%',
        background: bgGradients[color] || bgGradients.primary,
        border: 'none',
        boxShadow: '0 2px 12px rgba(124, 58, 237, 0.1)',
        transition: 'transform 0.2s, box-shadow 0.2s',
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: '0 8px 24px rgba(124, 58, 237, 0.18)',
        },
      }}
    >
      <CardContent sx={{ p: 2.5 }}>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
          <Box sx={{ flex: 1 }}>
            <Typography
              variant="caption"
              sx={{
                color: 'text.secondary',
                fontWeight: 600,
                fontSize: '0.72rem',
                textTransform: 'uppercase',
                letterSpacing: 0.8,
              }}
            >
              {title}
            </Typography>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 800,
                mt: 0.5,
                color: 'text.primary',
                lineHeight: 1.2,
              }}
            >
              {value}
            </Typography>
            {trend !== undefined && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.3, mt: 0.8 }}>
                {trend > 0 ? (
                  <TrendingUp sx={{ fontSize: 14, color: 'success.main' }} />
                ) : (
                  <TrendingDown sx={{ fontSize: 14, color: 'error.main' }} />
                )}
                <Typography
                  variant="caption"
                  sx={{
                    fontWeight: 700,
                    color: trend > 0 ? 'success.main' : 'error.main',
                  }}
                >
                  {Math.abs(trend)}% ce mois
                </Typography>
              </Box>
            )}
          </Box>

          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: '14px',
              background: gradients[color] || gradients.primary,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              boxShadow: `0 4px 12px rgba(124, 58, 237, 0.3)`,
              flexShrink: 0,
              '& svg': { fontSize: 22 },
            }}
          >
            {icon}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default StatCard;

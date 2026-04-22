import React, { useState } from 'react';
import {
  Box,
  Drawer,
  AppBar,
  Toolbar,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Menu,
  MenuItem,
  Avatar,
  Divider,
  IconButton,
  Tooltip,
} from '@mui/material';
import {
  Dashboard,
  Description,
  Settings,
  Logout,
  TrackChanges,
  CheckCircle,
  KeyboardArrowDown,
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const DRAWER_WIDTH = 250;

const Layout = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout, role } = useAuth();
  const [anchorEl, setAnchorEl] = useState(null);

  const handleMenuOpen = (e) => setAnchorEl(e.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const menuItems = {
    user: [
      { label: 'Dashboard', icon: <Dashboard />, path: '/dashboard-user' },
      { label: 'Factures', icon: <Description />, path: '/invoices' },
      { label: 'Suivi', icon: <TrackChanges />, path: '/tracking' },
    ],
    admin: [
      { label: 'Dashboard', icon: <Dashboard />, path: '/dashboard-admin' },
      { label: 'Factures', icon: <Description />, path: '/invoices' },
      { label: 'Validation', icon: <CheckCircle />, path: '/validation' },
      { label: 'Paramètres', icon: <Settings />, path: '/settings' },
    ],
  };

  const items = role === 'admin' ? menuItems.admin : menuItems.user;
  const initials = user?.email?.charAt(0).toUpperCase() || '?';

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', backgroundColor: 'background.default' }}>
      {/* AppBar */}
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          zIndex: (t) => t.zIndex.drawer + 1,
          background: 'linear-gradient(135deg, #7c3aed 0%, #a855f7 60%, #ec4899 100%)',
          borderBottom: '1px solid rgba(255,255,255,0.15)',
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Box
              sx={{
                width: 36,
                height: 36,
                borderRadius: '10px',
                background: 'rgba(255,255,255,0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.2rem',
              }}
            >
              💜
            </Box>
            <Typography variant="h6" sx={{ fontWeight: 700, color: '#fff', letterSpacing: 0.3 }}>
              FacturaPro
            </Typography>
          </Box>

          {user && (
            <Box
              onClick={handleMenuOpen}
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                cursor: 'pointer',
                background: 'rgba(255,255,255,0.15)',
                borderRadius: '12px',
                px: 1.5,
                py: 0.5,
                '&:hover': { background: 'rgba(255,255,255,0.25)' },
                transition: 'background 0.2s',
              }}
            >
              <Avatar
                sx={{
                  width: 30,
                  height: 30,
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  background: 'linear-gradient(135deg, #fdf2f8, #f5f3ff)',
                  color: '#7c3aed',
                }}
              >
                {initials}
              </Avatar>
              <Box sx={{ lineHeight: 1 }}>
                <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600, display: 'block' }}>
                  {user.name || user.email?.split('@')[0]}
                </Typography>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.65rem' }}>
                  {role === 'admin' ? 'Administrateur' : 'Comptable'}
                </Typography>
              </Box>
              <KeyboardArrowDown sx={{ color: 'rgba(255,255,255,0.8)', fontSize: 18 }} />
            </Box>
          )}

          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
            PaperProps={{
              sx: {
                borderRadius: '14px',
                mt: 1,
                minWidth: 200,
                boxShadow: '0 8px 30px rgba(124,58,237,0.2)',
                border: '1px solid rgba(124,58,237,0.1)',
              },
            }}
          >
            <Box sx={{ px: 2, py: 1.5 }}>
              <Typography variant="body2" sx={{ fontWeight: 700, color: 'text.primary' }}>
                {user?.email}
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                {role === 'admin' ? 'Administrateur' : 'Comptable'}
              </Typography>
            </Box>
            <Divider />
            <MenuItem onClick={handleLogout} sx={{ gap: 1, color: 'error.main', mx: 1, borderRadius: '8px', my: 0.5 }}>
              <Logout fontSize="small" />
              Déconnexion
            </MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      {/* Sidebar */}
      <Drawer
        variant="permanent"
        sx={{
          width: DRAWER_WIDTH,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: DRAWER_WIDTH,
            boxSizing: 'border-box',
            marginTop: '64px',
            height: 'calc(100vh - 64px)',
            background: '#ffffff',
            borderRight: '1px solid rgba(124, 58, 237, 0.1)',
            overflow: 'hidden',
          },
        }}
      >
        {/* Role badge */}
        <Box
          sx={{
            mx: 2,
            mt: 2,
            mb: 1,
            p: 1.5,
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #f5f3ff 0%, #fdf2f8 100%)',
            border: '1px solid rgba(124, 58, 237, 0.15)',
          }}
        >
          <Typography variant="caption" sx={{ color: '#7c3aed', fontWeight: 700, fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: 0.8 }}>
            {role === 'admin' ? '👑 Administrateur' : '✨ Comptable'}
          </Typography>
        </Box>

        <List sx={{ px: 1.5, pt: 0.5 }}>
          {items.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <ListItemButton
                key={item.path}
                onClick={() => navigate(item.path)}
                sx={{
                  borderRadius: '12px',
                  mb: 0.5,
                  px: 1.5,
                  py: 1,
                  background: isActive
                    ? 'linear-gradient(135deg, #7c3aed 0%, #a855f7 100%)'
                    : 'transparent',
                  '&:hover': {
                    background: isActive
                      ? 'linear-gradient(135deg, #5b21b6 0%, #7c3aed 100%)'
                      : 'rgba(124, 58, 237, 0.06)',
                  },
                  transition: 'all 0.2s ease',
                }}
              >
                <ListItemIcon
                  sx={{
                    color: isActive ? '#fff' : '#9ca3af',
                    minWidth: 38,
                    '& svg': { fontSize: 20 },
                  }}
                >
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    fontWeight: isActive ? 700 : 500,
                    fontSize: '0.875rem',
                    color: isActive ? '#fff' : '#374151',
                  }}
                />
                {isActive && (
                  <Box
                    sx={{
                      width: 6,
                      height: 6,
                      borderRadius: '50%',
                      background: 'rgba(255,255,255,0.8)',
                    }}
                  />
                )}
              </ListItemButton>
            );
          })}
        </List>

        {/* Bottom decoration */}
        <Box sx={{ flexGrow: 1 }} />
        <Box
          sx={{
            mx: 2,
            mb: 2,
            p: 2,
            borderRadius: '14px',
            background: 'linear-gradient(135deg, #7c3aed 0%, #ec4899 100%)',
            textAlign: 'center',
          }}
        >
          <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.9)', fontWeight: 600, display: 'block' }}>
            FacturaPro v1.0
          </Typography>
          <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.65rem' }}>
            Gestion des factures
          </Typography>
        </Box>
      </Drawer>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          marginTop: '64px',
          backgroundColor: 'background.default',
          minHeight: 'calc(100vh - 64px)',
        }}
      >
        {children}
      </Box>
    </Box>
  );
};

export default Layout;

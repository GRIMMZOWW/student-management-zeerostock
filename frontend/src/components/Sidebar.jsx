import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Box, Typography, Divider, Avatar } from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import DashboardIcon from '@mui/icons-material/Dashboard';

const NAV = [
  { label: 'Dashboard', icon: <DashboardIcon fontSize="small" />, path: '/' },
  { label: 'Students',  icon: <PeopleAltIcon fontSize="small" />, path: '/' },
];

const Sidebar = ({ width }) => {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  return (
    <Box sx={{
      width, position: 'fixed', top: 0, left: 0, bottom: 0, zIndex: 100,
      background: 'linear-gradient(180deg, #0F172A 0%, #111827 100%)',
      borderRight: '1px solid rgba(148,163,184,0.07)',
      display: 'flex', flexDirection: 'column',
      boxShadow: '4px 0 24px rgba(0,0,0,0.4)',
    }}>
      {/* Logo */}
      <Box sx={{ px: 3, py: 3.5, display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Box sx={{
          width: 38, height: 38, borderRadius: 2.5,
          background: 'linear-gradient(135deg, #6366F1, #8B5CF6)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 4px 16px rgba(99,102,241,0.5)',
        }}>
          <SchoolIcon sx={{ color: 'white', fontSize: 20 }} />
        </Box>
        <Box>
          <Typography fontWeight={800} fontSize={16} color="white" lineHeight={1.2}>Student MS</Typography>
          <Typography fontSize={10} color="text.secondary" lineHeight={1} sx={{ mt: 0.3 }}>MANAGEMENT SYSTEM</Typography>
        </Box>
      </Box>

      <Divider sx={{ mx: 2, borderColor: 'rgba(148,163,184,0.07)' }} />

      {/* Nav label */}
      <Typography sx={{ px: 3, pt: 3, pb: 1, fontSize: 10, fontWeight: 700, color: 'text.disabled', letterSpacing: '0.1em' }}>
        NAVIGATION
      </Typography>

      {/* Nav items */}
      <Box sx={{ px: 2, flex: 1 }}>
        {NAV.map(item => {
          const active = pathname === item.path;
          return (
            <Box key={item.label} onClick={() => navigate(item.path)} sx={{
              display: 'flex', alignItems: 'center', gap: 1.5,
              px: 2, py: 1.5, borderRadius: 2.5, mb: 0.5, cursor: 'pointer',
              background: active ? 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(139,92,246,0.1))' : 'transparent',
              border: active ? '1px solid rgba(99,102,241,0.3)' : '1px solid transparent',
              color: active ? '#818CF8' : 'text.secondary',
              transition: 'all 0.2s ease',
              '&:hover': {
                background: 'rgba(99,102,241,0.1)',
                color: '#818CF8',
              },
            }}>
              <Box sx={{ color: active ? '#6366F1' : 'inherit', display: 'flex' }}>{item.icon}</Box>
              <Typography fontSize={14} fontWeight={active ? 700 : 500}>{item.label}</Typography>
              {active && (
                <Box sx={{ ml: 'auto', width: 6, height: 6, borderRadius: '50%', bgcolor: '#6366F1',
                  boxShadow: '0 0 8px #6366F1' }} />
              )}
            </Box>
          );
        })}
      </Box>

      <Divider sx={{ mx: 2, borderColor: 'rgba(148,163,184,0.07)' }} />

      {/* Footer */}
      <Box sx={{ px: 3, py: 2.5, display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Avatar sx={{ width: 34, height: 34, bgcolor: 'rgba(99,102,241,0.2)', fontSize: 13, fontWeight: 800, color: '#818CF8' }}>
          ZS
        </Avatar>
        <Box>
          <Typography fontSize={13} fontWeight={700} color="text.primary">Zeerostock</Typography>
          <Typography fontSize={11} color="text.secondary">Admin Panel</Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default Sidebar;

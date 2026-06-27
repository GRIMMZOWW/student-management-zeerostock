import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Box, Chip } from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';

const Navbar = () => {
  const navigate = useNavigate();
  return (
    <AppBar position="sticky" elevation={0}
      sx={{ background: 'linear-gradient(135deg, #1E1B4B 0%, #4F46E5 100%)', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
      <Toolbar sx={{ maxWidth: 1100, width: '100%', mx: 'auto', px: { xs: 2, md: 3 } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, cursor: 'pointer', flexGrow: 1 }}
          onClick={() => navigate('/')}>
          <Box sx={{ bgcolor: 'rgba(255,255,255,0.15)', borderRadius: 2, p: 0.8, display: 'flex' }}>
            <SchoolIcon sx={{ color: 'white', fontSize: 22 }} />
          </Box>
          <Box>
            <Typography variant="h6" sx={{ color: 'white', fontSize: 17, lineHeight: 1.2 }}>
              Student MS
            </Typography>
            <Typography sx={{ color: 'rgba(255,255,255,0.55)', fontSize: 11, lineHeight: 1 }}>
              Management System
            </Typography>
          </Box>
        </Box>
        <Chip label="v1.0" size="small"
          sx={{ bgcolor: 'rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.7)', fontSize: 11, height: 24 }} />
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;

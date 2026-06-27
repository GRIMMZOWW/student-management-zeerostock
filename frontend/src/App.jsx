import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Box } from '@mui/material';
import Sidebar from './components/Sidebar';
import StudentsPage from './pages/StudentsPage';
import StudentDetailPage from './pages/StudentDetailPage';

const SIDEBAR_W = 260;

const App = () => (
  <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
    <Sidebar width={SIDEBAR_W} />
    <Box component="main" sx={{
      flex: 1,
      ml: `${SIDEBAR_W}px`,
      minHeight: '100vh',
      bgcolor: '#0F172A',
      background: 'radial-gradient(ellipse at top right, rgba(99,102,241,0.06) 0%, transparent 60%), #0F172A',
    }}>
      <Routes>
        <Route path="/"             element={<StudentsPage />} />
        <Route path="/students/:id" element={<StudentDetailPage />} />
      </Routes>
    </Box>
  </Box>
);

export default App;

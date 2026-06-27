import { createTheme, alpha } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary:    { main: '#6366F1', light: '#818CF8', dark: '#4F46E5', contrastText: '#fff' },
    secondary:  { main: '#06B6D4', light: '#22D3EE', dark: '#0891B2' },
    success:    { main: '#10B981', light: '#34D399', dark: '#059669' },
    warning:    { main: '#F59E0B', light: '#FCD34D', dark: '#D97706' },
    error:      { main: '#F43F5E', light: '#FB7185', dark: '#E11D48' },
    background: { default: '#0F172A', paper: '#1E293B' },
    text:       { primary: '#F1F5F9', secondary: '#94A3B8', disabled: '#475569' },
    divider:    'rgba(148,163,184,0.08)',
  },
  typography: {
    fontFamily: '"Plus Jakarta Sans", sans-serif',
    h3: { fontWeight: 800, letterSpacing: '-1px' },
    h4: { fontWeight: 800, letterSpacing: '-0.5px' },
    h5: { fontWeight: 700 },
    h6: { fontWeight: 700 },
    subtitle1: { fontWeight: 600 },
    button: { textTransform: 'none', fontWeight: 700, letterSpacing: '0.01em' },
    caption: { fontWeight: 500 },
  },
  shape: { borderRadius: 14 },
  shadows: [
    'none',
    '0 1px 3px rgba(0,0,0,0.4)',
    '0 4px 16px rgba(0,0,0,0.3)',
    '0 8px 32px rgba(0,0,0,0.4)',
    ...Array(21).fill('0 12px 48px rgba(0,0,0,0.5)'),
  ],
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          padding: '10px 24px',
          boxShadow: 'none',
          '&:hover': { boxShadow: '0 4px 20px rgba(99,102,241,0.4)', transform: 'translateY(-1px)' },
          transition: 'all 0.2s ease',
        },
        containedPrimary: {
          background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
        },
        containedError: {
          background: 'linear-gradient(135deg, #F43F5E 0%, #E11D48 100%)',
        },
        outlined: {
          borderColor: 'rgba(148,163,184,0.2)',
          '&:hover': { borderColor: '#6366F1', background: 'rgba(99,102,241,0.08)' },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 20,
          background: '#1E293B',
          border: '1px solid rgba(148,163,184,0.08)',
          boxShadow: '0 4px 24px rgba(0,0,0,0.3)',
          backgroundImage: 'none',
        },
      },
    },
    MuiTextField: {
      defaultProps: { variant: 'outlined' },
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 12,
            background: 'rgba(15,23,42,0.5)',
            '& fieldset': { borderColor: 'rgba(148,163,184,0.15)' },
            '&:hover fieldset': { borderColor: 'rgba(99,102,241,0.5)' },
            '&.Mui-focused fieldset': { borderColor: '#6366F1', borderWidth: 2 },
          },
          '& .MuiInputLabel-root.Mui-focused': { color: '#6366F1' },
        },
      },
    },
    MuiSelect: {
      styleOverrides: {
        root: { borderRadius: 12 },
      },
    },
    MuiTableHead: {
      styleOverrides: {
        root: {
          '& .MuiTableCell-head': {
            background: 'rgba(99,102,241,0.08)',
            color: '#818CF8',
            fontWeight: 700,
            fontSize: 11,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            borderBottom: '1px solid rgba(148,163,184,0.08)',
          },
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: { borderColor: 'rgba(148,163,184,0.06)', padding: '14px 16px' },
      },
    },
    MuiTableRow: {
      styleOverrides: {
        root: {
          '&:hover': { background: 'rgba(99,102,241,0.05)' },
          transition: 'background 0.15s ease',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { fontWeight: 700, fontSize: 12, borderRadius: 8 },
        colorSuccess: { background: 'rgba(16,185,129,0.15)', color: '#34D399' },
        colorWarning: { background: 'rgba(245,158,11,0.15)', color: '#FCD34D' },
        colorError:   { background: 'rgba(244,63,94,0.15)',  color: '#FB7185' },
        colorPrimary: { background: 'rgba(99,102,241,0.15)', color: '#818CF8' },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 24,
          background: '#1E293B',
          border: '1px solid rgba(148,163,184,0.1)',
          boxShadow: '0 24px 80px rgba(0,0,0,0.6)',
        },
      },
    },
    MuiLinearProgress: {
      styleOverrides: { root: { borderRadius: 10, height: 8, background: 'rgba(148,163,184,0.1)' } },
    },
    MuiAvatar: {
      styleOverrides: { root: { fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 800 } },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: { background: '#0F172A', border: '1px solid rgba(148,163,184,0.15)', borderRadius: 8, fontSize: 12, fontWeight: 600 },
      },
    },
    MuiSkeleton: {
      styleOverrides: { root: { background: 'rgba(148,163,184,0.08)' } },
    },
  },
});

export default theme;

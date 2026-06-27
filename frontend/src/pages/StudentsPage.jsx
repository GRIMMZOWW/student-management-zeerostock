import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Box, Typography, Button, Card, TextField, InputAdornment,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Chip, IconButton, Dialog, DialogTitle, DialogContent, DialogActions,
  Avatar, Skeleton, Alert, Pagination, Stack, Tooltip,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import CircularProgress from '@mui/material/CircularProgress';
import * as api from '../api';
import StudentForm from '../components/StudentForm';

const AVATAR_GRADIENTS = [
  'linear-gradient(135deg,#6366F1,#8B5CF6)',
  'linear-gradient(135deg,#EC4899,#F43F5E)',
  'linear-gradient(135deg,#06B6D4,#6366F1)',
  'linear-gradient(135deg,#10B981,#06B6D4)',
  'linear-gradient(135deg,#F59E0B,#EF4444)',
  'linear-gradient(135deg,#8B5CF6,#EC4899)',
];
const getGrad = (name) => AVATAR_GRADIENTS[(name || 'A').charCodeAt(0) % AVATAR_GRADIENTS.length];

const scoreChip = (avg) => {
  if (avg === null) return { label: 'No data', color: 'default' };
  if (avg >= 90) return { label: `${avg}%`, color: 'success' };
  if (avg >= 75) return { label: `${avg}%`, color: 'primary' };
  if (avg >= 60) return { label: `${avg}%`, color: 'warning' };
  return { label: `${avg}%`, color: 'error' };
};

const StatCard = ({ icon, label, value, gradient, delay = 0 }) => (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay, duration: 0.4 }} style={{ flex: 1 }}>
    <Card sx={{
      p: 2.5, display: 'flex', alignItems: 'center', gap: 2,
      position: 'relative', overflow: 'hidden',
      '&::before': {
        content: '""', position: 'absolute', top: 0, left: 0, right: 0, height: 3,
        background: gradient,
      },
    }}>
      <Box sx={{
        width: 48, height: 48, borderRadius: 3, display: 'flex',
        alignItems: 'center', justifyContent: 'center',
        background: gradient, boxShadow: `0 4px 16px rgba(0,0,0,0.3)`,
        flexShrink: 0,
      }}>
        {React.cloneElement(icon, { sx: { color: 'white', fontSize: 22 } })}
      </Box>
      <Box>
        <Typography variant="h4" fontWeight={800} color="white" lineHeight={1}>{value}</Typography>
        <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>{label}</Typography>
      </Box>
    </Card>
  </motion.div>
);

const MotionRow = motion(TableRow);

const StudentsPage = () => {
  const navigate = useNavigate();
  const [students,    setStudents]    = useState([]);
  const [pagination,  setPagination]  = useState({ page: 1, limit: 8, total: 0, totalPages: 0 });
  const [search,      setSearch]      = useState('');
  const [loading,     setLoading]     = useState(true);
  const [error,       setError]       = useState('');
  const [showForm,    setShowForm]    = useState(false);
  const [editTarget,  setEditTarget]  = useState(null);
  const [formLoading, setFormLoading] = useState(false);
  const [formError,   setFormError]   = useState('');
  const [deleteTgt,   setDeleteTgt]   = useState(null);
  const [delLoading,  setDelLoading]  = useState(false);

  const fetchStudents = useCallback(async (page = 1, q = search) => {
    setLoading(true); setError('');
    try {
      const res = await api.getStudents({ page, limit: pagination.limit, search: q });
      setStudents(res.data);
      setPagination(p => ({ ...p, ...res.pagination }));
    } catch (e) { setError(e.message); }
    finally { setLoading(false); }
  }, [search, pagination.limit]);

  useEffect(() => { fetchStudents(1, ''); }, []);
  useEffect(() => { const t = setTimeout(() => fetchStudents(1, search), 400); return () => clearTimeout(t); }, [search]);

  const handleSubmit = async (data) => {
    setFormLoading(true); setFormError('');
    try {
      editTarget ? await api.updateStudent(editTarget.id, data) : await api.createStudent(data);
      setShowForm(false); fetchStudents(pagination.page, search);
    } catch (e) { setFormError(e.message); }
    finally { setFormLoading(false); }
  };

  const handleDelete = async () => {
    setDelLoading(true);
    try { await api.deleteStudent(deleteTgt.id); setDeleteTgt(null); fetchStudents(pagination.page, search); }
    catch (e) { setError(e.message); }
    finally { setDelLoading(false); }
  };

  const withMarks = students.filter(s => s.total_marks > 0).length;
  const avgAll = students.length && students.some(s => s.average_score)
    ? Math.round(students.filter(s => s.average_score).reduce((a, s) => a + parseFloat(s.average_score), 0) / students.filter(s => s.average_score).length)
    : 0;

  return (
    <Box sx={{ p: { xs: 3, md: 4 }, maxWidth: 1200 }}>

      {/* Page header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mb: 4 }}>
          <Box>
            <Typography variant="caption" sx={{ color: '#6366F1', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              Overview
            </Typography>
            <Typography variant="h4" color="white" mt={0.5}>Student Records</Typography>
            <Typography color="text.secondary" fontSize={14} mt={0.5}>
              Track academic performance and manage student data
            </Typography>
          </Box>
          <Button variant="contained" startIcon={<AddIcon />}
            onClick={() => { setEditTarget(null); setFormError(''); setShowForm(true); }}
            sx={{ px: 3, py: 1.3, borderRadius: 3, fontSize: 14 }}>
            Add Student
          </Button>
        </Box>
      </motion.div>

      {/* Stat cards */}
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2.5} sx={{ mb: 4 }}>
        <StatCard icon={<PeopleAltIcon />}  label="Total Students" value={pagination.total} gradient="linear-gradient(135deg,#6366F1,#8B5CF6)" delay={0} />
        <StatCard icon={<EmojiEventsIcon />} label="With Marks"    value={withMarks}         gradient="linear-gradient(135deg,#06B6D4,#6366F1)" delay={0.08} />
        <StatCard icon={<TrendingUpIcon />}  label="Avg Score"     value={avgAll ? `${avgAll}%` : '—'} gradient="linear-gradient(135deg,#10B981,#06B6D4)" delay={0.16} />
      </Stack>

      {error && <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }} onClose={() => setError('')}>{error}</Alert>}

      {/* Table card */}
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <Card>
          {/* Search bar */}
          <Box sx={{ p: 2.5, borderBottom: '1px solid', borderColor: 'divider', display: 'flex', gap: 2, alignItems: 'center' }}>
            <TextField
              placeholder="Search students…" value={search}
              onChange={e => setSearch(e.target.value)}
              size="small" sx={{ width: 300 }}
              InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon fontSize="small" sx={{ color: 'text.disabled' }} /></InputAdornment> }}
            />
            <Typography sx={{ ml: 'auto', fontSize: 13, color: 'text.secondary' }}>
              {pagination.total} student{pagination.total !== 1 ? 's' : ''}
            </Typography>
          </Box>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  {['Student', 'Email', 'Class', 'Avg Score', 'Subjects', 'Actions'].map(h => (
                    <TableCell key={h}>{h}</TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {loading ? (
                  Array.from({ length: 5 }).map((_, i) => (
                    <TableRow key={i}>
                      {Array.from({ length: 6 }).map((_, j) => (
                        <TableCell key={j}><Skeleton height={20} width={j === 0 ? 160 : 80} /></TableCell>
                      ))}
                    </TableRow>
                  ))
                ) : students.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6}>
                      <Box sx={{ py: 10, textAlign: 'center' }}>
                        <Typography fontSize={52} mb={2}>👩‍🎓</Typography>
                        <Typography color="text.secondary" fontWeight={600} fontSize={16}>
                          {search ? 'No students match your search' : 'No students yet'}
                        </Typography>
                        {!search && (
                          <Button variant="contained" sx={{ mt: 2.5, borderRadius: 2.5 }}
                            onClick={() => { setEditTarget(null); setShowForm(true); }}>
                            Add First Student
                          </Button>
                        )}
                      </Box>
                    </TableCell>
                  </TableRow>
                ) : (
                  <AnimatePresence>
                    {students.map((s, i) => {
                      const chip = scoreChip(s.average_score);
                      return (
                        <MotionRow key={s.id}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.04, duration: 0.3 }}>
                          <TableCell>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                              <Avatar sx={{
                                background: getGrad(s.first_name),
                                width: 38, height: 38, fontSize: 13, fontWeight: 800,
                                boxShadow: '0 2px 12px rgba(0,0,0,0.4)',
                              }}>
                                {s.first_name[0]}{s.last_name[0]}
                              </Avatar>
                              <Box>
                                <Typography
                                  fontWeight={700} fontSize={14} color="primary.light"
                                  sx={{ cursor: 'pointer', '&:hover': { color: 'primary.main' } }}
                                  onClick={() => navigate(`/students/${s.id}`)}>
                                  {s.first_name} {s.last_name}
                                </Typography>
                              </Box>
                            </Box>
                          </TableCell>
                          <TableCell sx={{ color: 'text.secondary', fontSize: 13 }}>{s.email}</TableCell>
                          <TableCell>
                            {s.class
                              ? <Chip label={s.class} size="small" sx={{ bgcolor: 'rgba(99,102,241,0.12)', color: '#818CF8', fontWeight: 700 }} />
                              : <Typography color="text.disabled" fontSize={13}>—</Typography>}
                          </TableCell>
                          <TableCell>
                            <Chip label={chip.label} color={chip.color} size="small"
                              variant={chip.color === 'default' ? 'outlined' : 'filled'} />
                          </TableCell>
                          <TableCell sx={{ color: 'text.secondary', fontSize: 13 }}>
                            {s.total_marks} subject{s.total_marks !== 1 ? 's' : ''}
                          </TableCell>
                          <TableCell>
                            <Box sx={{ display: 'flex', gap: 0.5 }}>
                              <Tooltip title="View">
                                <IconButton size="small" onClick={() => navigate(`/students/${s.id}`)}
                                  sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main', bgcolor: 'rgba(99,102,241,0.1)' } }}>
                                  <VisibilityIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                              <Tooltip title="Edit">
                                <IconButton size="small"
                                  onClick={() => { setEditTarget(s); setFormError(''); setShowForm(true); }}
                                  sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main', bgcolor: 'rgba(99,102,241,0.1)' } }}>
                                  <EditIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                              <Tooltip title="Delete">
                                <IconButton size="small" onClick={() => setDeleteTgt(s)}
                                  sx={{ color: 'text.secondary', '&:hover': { color: 'error.main', bgcolor: 'rgba(244,63,94,0.1)' } }}>
                                  <DeleteIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            </Box>
                          </TableCell>
                        </MotionRow>
                      );
                    })}
                  </AnimatePresence>
                )}
              </TableBody>
            </Table>
          </TableContainer>

          {pagination.totalPages > 1 && (
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', px: 3, py: 2, borderTop: '1px solid', borderColor: 'divider' }}>
              <Typography variant="caption" color="text.secondary">
                Showing {(pagination.page - 1) * pagination.limit + 1}–{Math.min(pagination.page * pagination.limit, pagination.total)} of {pagination.total}
              </Typography>
              <Pagination count={pagination.totalPages} page={pagination.page}
                onChange={(_, p) => fetchStudents(p, search)}
                color="primary" shape="rounded" size="small"
                sx={{ '& .MuiPaginationItem-root': { color: 'text.secondary' } }}
              />
            </Box>
          )}
        </Card>
      </motion.div>

      {/* Add/Edit Dialog */}
      <Dialog open={showForm} onClose={() => setShowForm(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 800, fontSize: 20, pb: 1 }}>
          {editTarget ? '✏️ Edit Student' : '🎓 New Student'}
        </DialogTitle>
        <DialogContent sx={{ pt: '12px !important' }}>
          <StudentForm initial={editTarget} onSubmit={handleSubmit}
            onCancel={() => setShowForm(false)} loading={formLoading} error={formError} />
        </DialogContent>
      </Dialog>

      {/* Delete Dialog */}
      <Dialog open={!!deleteTgt} onClose={() => setDeleteTgt(null)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 800 }}>Delete Student?</DialogTitle>
        <DialogContent>
          <Typography color="text.secondary" fontSize={14}>
            Permanently delete <Box component="span" sx={{ color: 'white', fontWeight: 700 }}>{deleteTgt?.first_name} {deleteTgt?.last_name}</Box> and all their marks? This cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3, gap: 1 }}>
          <Button variant="outlined" onClick={() => setDeleteTgt(null)} disabled={delLoading}>Cancel</Button>
          <Button variant="contained" color="error" onClick={handleDelete} disabled={delLoading}
            startIcon={delLoading ? <CircularProgress size={14} color="inherit" /> : <DeleteIcon />}>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default StudentsPage;

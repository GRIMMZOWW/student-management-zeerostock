import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Box, Typography, Button, Card, Grid, Avatar, Chip,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  IconButton, Dialog, DialogTitle, DialogContent, DialogActions,
  Alert, Skeleton, Tooltip, LinearProgress, Divider, Stack,
  CircularProgress,
} from '@mui/material';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RTooltip } from 'recharts';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EditIcon from '@mui/icons-material/Edit';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import ClassIcon from '@mui/icons-material/Class';
import CakeIcon from '@mui/icons-material/Cake';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import * as api from '../api';
import StudentForm from '../components/StudentForm';
import MarkForm from '../components/MarkForm';

const AVATAR_GRADIENTS = [
  'linear-gradient(135deg,#6366F1,#8B5CF6)',
  'linear-gradient(135deg,#EC4899,#F43F5E)',
  'linear-gradient(135deg,#06B6D4,#6366F1)',
  'linear-gradient(135deg,#10B981,#06B6D4)',
  'linear-gradient(135deg,#F59E0B,#EF4444)',
  'linear-gradient(135deg,#8B5CF6,#EC4899)',
];
const getGrad  = (n) => AVATAR_GRADIENTS[(n || 'A').charCodeAt(0) % AVATAR_GRADIENTS.length];
const fmtDate  = (d) => d ? new Date(d).toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' }) : '—';

const gradeInfo = (pct) => {
  if (!pct) return { grade: '—', color: '#475569', bg: 'rgba(71,85,105,0.15)' };
  if (pct >= 90) return { grade: 'A+', color: '#34D399', bg: 'rgba(16,185,129,0.12)' };
  if (pct >= 80) return { grade: 'A',  color: '#34D399', bg: 'rgba(16,185,129,0.12)' };
  if (pct >= 70) return { grade: 'B',  color: '#818CF8', bg: 'rgba(99,102,241,0.12)' };
  if (pct >= 60) return { grade: 'C',  color: '#FCD34D', bg: 'rgba(245,158,11,0.12)' };
  return              { grade: 'D',  color: '#FB7185', bg: 'rgba(244,63,94,0.12)' };
};

const scoreColor = (pct) => pct >= 90 ? 'success' : pct >= 75 ? 'primary' : pct >= 60 ? 'warning' : 'error';
const scoreHex   = (pct) => pct >= 90 ? '#34D399' : pct >= 75 ? '#818CF8' : pct >= 60 ? '#FCD34D' : '#FB7185';

const InfoItem = ({ icon, label, value }) => (
  <Box>
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
      {React.cloneElement(icon, { sx: { fontSize: 14, color: 'text.disabled' } })}
      <Typography fontSize={11} color="text.disabled" fontWeight={600} letterSpacing="0.05em" textTransform="uppercase">{label}</Typography>
    </Box>
    <Typography fontSize={15} fontWeight={700} color="white">{value || '—'}</Typography>
  </Box>
);

// Donut score chart
const ScoreDonut = ({ pct, avg, grade, color }) => {
  const data = [{ value: pct }, { value: 100 - pct }];
  return (
    <Box sx={{ position: 'relative', width: 140, height: 140, flexShrink: 0 }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} cx="50%" cy="50%" innerRadius={48} outerRadius={64}
            startAngle={90} endAngle={-270} dataKey="value" strokeWidth={0}>
            <Cell fill={color} />
            <Cell fill="rgba(148,163,184,0.08)" />
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <Box sx={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center' }}>
        <Typography fontSize={22} fontWeight={800} color="white" lineHeight={1}>{avg ?? '—'}</Typography>
        <Typography fontSize={11} color="text.secondary" fontWeight={600}>avg %</Typography>
      </Box>
    </Box>
  );
};

const StudentDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [student,     setStudent]     = useState(null);
  const [subjects,    setSubjects]    = useState([]);
  const [loading,     setLoading]     = useState(true);
  const [error,       setError]       = useState('');
  const [showEdit,    setShowEdit]    = useState(false);
  const [editLoading, setEditLoading] = useState(false);
  const [editError,   setEditError]   = useState('');
  const [showMark,    setShowMark]    = useState(false);
  const [markLoading, setMarkLoading] = useState(false);
  const [markError,   setMarkError]   = useState('');
  const [delMark,     setDelMark]     = useState(null);
  const [delLoading,  setDelLoading]  = useState(false);

  const fetchData = async () => {
    setLoading(true); setError('');
    try {
      const [sr, subr] = await Promise.all([api.getStudent(id), api.getSubjects()]);
      setStudent(sr.data); setSubjects(subr.data);
    } catch (e) {
      if (e.message.includes('not found')) navigate('/');
      else setError(e.message);
    } finally { setLoading(false); }
  };

  useEffect(() => { fetchData(); }, [id]);

  const handleEdit     = async (d) => { setEditLoading(true); setEditError(''); try { await api.updateStudent(id, d); setShowEdit(false); fetchData(); } catch (e) { setEditError(e.message); } finally { setEditLoading(false); } };
  const handleAddMark  = async (d) => { setMarkLoading(true); setMarkError(''); try { await api.addMark(id, d); setShowMark(false); fetchData(); } catch (e) { setMarkError(e.message); } finally { setMarkLoading(false); } };
  const handleDelMark  = async ()  => { setDelLoading(true); try { await api.deleteMark(delMark.id); setDelMark(null); fetchData(); } catch (e) { setError(e.message); } finally { setDelLoading(false); } };

  if (loading) return (
    <Box sx={{ p: 4 }}>
      <Skeleton variant="rectangular" height={240} sx={{ borderRadius: 5, mb: 3 }} />
      <Skeleton variant="rectangular" height={320} sx={{ borderRadius: 5 }} />
    </Box>
  );
  if (!student) return null;

  const avg    = student.marks.length
    ? parseFloat((student.marks.reduce((s, m) => s + parseFloat(m.score), 0) / student.marks.length).toFixed(1))
    : null;
  const gi     = gradeInfo(avg);
  const bestMark  = student.marks.length ? student.marks.reduce((b, m) => parseFloat(m.score) > parseFloat(b.score) ? m : b) : null;

  return (
    <Box sx={{ p: { xs: 3, md: 4 }, maxWidth: 1000 }}>

      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>
        <Button startIcon={<ArrowBackIcon />} onClick={() => navigate('/')}
          sx={{ mb: 3, color: 'text.secondary', fontWeight: 600, borderRadius: 2,
            '&:hover': { bgcolor: 'rgba(99,102,241,0.1)', color: '#818CF8' } }}>
          Back to Students
        </Button>
      </motion.div>

      {error && <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }} onClose={() => setError('')}>{error}</Alert>}

      {/* Hero profile card */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
        <Card sx={{ mb: 3, overflow: 'hidden', position: 'relative' }}>
          {/* gradient bg strip */}
          <Box sx={{
            position: 'absolute', top: 0, left: 0, right: 0, height: 120,
            background: 'linear-gradient(135deg, rgba(99,102,241,0.15) 0%, rgba(139,92,246,0.08) 100%)',
            borderBottom: '1px solid rgba(99,102,241,0.15)',
          }} />
          <Box sx={{ position: 'relative', p: 3.5 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 4 }}>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2.5 }}>
                <Avatar sx={{
                  background: getGrad(student.first_name),
                  width: 80, height: 80, fontSize: 28, fontWeight: 800,
                  boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
                  border: '3px solid rgba(255,255,255,0.1)',
                }}>
                  {student.first_name[0]}{student.last_name[0]}
                </Avatar>
                <Box sx={{ pt: 0.5 }}>
                  <Typography variant="h4" color="white" sx={{ fontSize: { xs: 22, md: 28 } }}>
                    {student.first_name} {student.last_name}
                  </Typography>
                  <Typography color="text.secondary" fontSize={14} mt={0.3}>{student.email}</Typography>
                  <Stack direction="row" spacing={1} mt={1.5}>
                    {student.class && (
                      <Chip label={student.class} size="small"
                        sx={{ bgcolor: 'rgba(99,102,241,0.15)', color: '#818CF8', fontWeight: 700 }} />
                    )}
                    <Chip label={`Grade ${gi.grade}`} size="small"
                      sx={{ bgcolor: gi.bg, color: gi.color, fontWeight: 800 }} />
                  </Stack>
                </Box>
              </Box>
              <Button variant="outlined" startIcon={<EditIcon />} size="small"
                onClick={() => { setEditError(''); setShowEdit(true); }}
                sx={{ borderRadius: 2.5, alignSelf: 'flex-start', mt: 0.5 }}>
                Edit
              </Button>
            </Box>

            <Grid container spacing={4}>
              <Grid item xs={6} sm={3}><InfoItem icon={<PhoneIcon />}  label="Phone"     value={student.phone} /></Grid>
              <Grid item xs={6} sm={3}><InfoItem icon={<CakeIcon />}   label="Birthday"  value={fmtDate(student.dob)} /></Grid>
              <Grid item xs={6} sm={3}><InfoItem icon={<ClassIcon />}  label="Class"     value={student.class} /></Grid>
              <Grid item xs={6} sm={3}><InfoItem icon={<EmojiEventsIcon />} label="Best Subject" value={bestMark?.subject_name} /></Grid>
            </Grid>
          </Box>
        </Card>
      </motion.div>

      {/* Score summary + marks table */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 }}>
        <Card>
          <Box sx={{ px: 3, pt: 3, pb: 2.5, display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid', borderColor: 'divider' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
              {/* Donut chart */}
              {avg !== null ? (
                <ScoreDonut pct={avg} avg={avg} grade={gi.grade} color={scoreHex(avg)} />
              ) : (
                <Box sx={{ width: 140, height: 140, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  borderRadius: '50%', border: '2px dashed rgba(148,163,184,0.15)' }}>
                  <Typography color="text.disabled" fontSize={12} fontWeight={600}>No data</Typography>
                </Box>
              )}
              <Box>
                <Typography variant="h6" color="white">Marks & Scores</Typography>
                <Typography variant="caption" color="text.secondary">
                  {student.marks.length} subject{student.marks.length !== 1 ? 's' : ''} recorded
                </Typography>
                {avg !== null && (
                  <Box sx={{ mt: 1.5, display: 'flex', gap: 1 }}>
                    <Box sx={{ textAlign: 'center', px: 2, py: 1, bgcolor: 'rgba(99,102,241,0.1)', borderRadius: 2 }}>
                      <Typography fontSize={18} fontWeight={800} sx={{ color: gi.color }}>{gi.grade}</Typography>
                      <Typography fontSize={10} color="text.disabled" fontWeight={700}>GRADE</Typography>
                    </Box>
                    <Box sx={{ textAlign: 'center', px: 2, py: 1, bgcolor: 'rgba(99,102,241,0.1)', borderRadius: 2 }}>
                      <Typography fontSize={18} fontWeight={800} color="white">{student.marks.length}</Typography>
                      <Typography fontSize={10} color="text.disabled" fontWeight={700}>EXAMS</Typography>
                    </Box>
                  </Box>
                )}
              </Box>
            </Box>
            <Button variant="contained" startIcon={<AddIcon />} size="small"
              onClick={() => { setMarkError(''); setShowMark(true); }}
              sx={{ borderRadius: 2.5, alignSelf: 'flex-start' }}>
              Add Mark
            </Button>
          </Box>

          {student.marks.length === 0 ? (
            <Box sx={{ py: 10, textAlign: 'center' }}>
              <Typography fontSize={48} mb={2}>📝</Typography>
              <Typography color="text.secondary" fontWeight={600}>No marks recorded yet</Typography>
              <Button variant="contained" sx={{ mt: 2.5, borderRadius: 2.5 }} onClick={() => setShowMark(true)}>
                Add First Mark
              </Button>
            </Box>
          ) : (
            <>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      {['Subject', 'Score', 'Progress', 'Exam Date', ''].map(h => <TableCell key={h}>{h}</TableCell>)}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {student.marks.map((m, i) => {
                      const pct = parseFloat(((m.score / m.max_score) * 100).toFixed(1));
                      return (
                        <motion.tr key={m.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.05 }} style={{ display: 'table-row' }}>
                          <TableCell>
                            <Typography fontWeight={700} fontSize={14} color="white">{m.subject_name}</Typography>
                          </TableCell>
                          <TableCell>
                            <Chip label={`${m.score}/${m.max_score}`} size="small" color={scoreColor(pct)} sx={{ fontWeight: 700 }} />
                          </TableCell>
                          <TableCell sx={{ minWidth: 180 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                              <LinearProgress variant="determinate" value={pct}
                                color={scoreColor(pct)}
                                sx={{ flex: 1, '& .MuiLinearProgress-bar': { borderRadius: 10 } }} />
                              <Typography fontSize={12} fontWeight={700} color="text.secondary" sx={{ minWidth: 40 }}>
                                {pct}%
                              </Typography>
                            </Box>
                          </TableCell>
                          <TableCell sx={{ color: 'text.secondary', fontSize: 13 }}>{fmtDate(m.exam_date)}</TableCell>
                          <TableCell align="right">
                            <Tooltip title="Delete mark">
                              <IconButton size="small" onClick={() => setDelMark(m)}
                                sx={{ color: 'text.disabled', '&:hover': { color: 'error.main', bgcolor: 'rgba(244,63,94,0.1)' } }}>
                                <DeleteIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>
                          </TableCell>
                        </motion.tr>
                      );
                    })}
                  </TableBody>
                </Table>
              </TableContainer>
              {student.marks.length > 1 && (
                <Box sx={{ px: 3, py: 2, borderTop: '1px solid', borderColor: 'divider',
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  background: 'rgba(99,102,241,0.04)' }}>
                  <Typography fontSize={13} fontWeight={600} color="text.secondary">Overall Average</Typography>
                  <Chip label={`${avg}% — Grade ${gi.grade}`} size="small" sx={{ bgcolor: gi.bg, color: gi.color, fontWeight: 800, fontSize: 13 }} />
                </Box>
              )}
            </>
          )}
        </Card>
      </motion.div>

      {/* Dialogs */}
      <Dialog open={showEdit} onClose={() => setShowEdit(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 800 }}>✏️ Edit Student</DialogTitle>
        <DialogContent sx={{ pt: '12px !important' }}>
          <StudentForm initial={student} onSubmit={handleEdit} onCancel={() => setShowEdit(false)} loading={editLoading} error={editError} />
        </DialogContent>
      </Dialog>

      <Dialog open={showMark} onClose={() => setShowMark(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 800 }}>📝 Add Mark</DialogTitle>
        <DialogContent sx={{ pt: '12px !important' }}>
          <MarkForm subjects={subjects} onSubmit={handleAddMark} onCancel={() => setShowMark(false)} loading={markLoading} error={markError} />
        </DialogContent>
      </Dialog>

      <Dialog open={!!delMark} onClose={() => setDelMark(null)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 800 }}>Delete Mark?</DialogTitle>
        <DialogContent>
          <Typography color="text.secondary" fontSize={14}>
            Delete <Box component="span" sx={{ color: 'white', fontWeight: 700 }}>{delMark?.subject_name}</Box> mark ({delMark?.score}/{delMark?.max_score})? Cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3, gap: 1 }}>
          <Button variant="outlined" onClick={() => setDelMark(null)} disabled={delLoading}>Cancel</Button>
          <Button variant="contained" color="error" onClick={handleDelMark} disabled={delLoading}
            startIcon={delLoading ? <CircularProgress size={14} color="inherit" /> : <DeleteIcon />}>Delete</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default StudentDetailPage;

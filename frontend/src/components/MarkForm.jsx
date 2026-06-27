import React, { useState, useEffect } from 'react';
import { Grid, TextField, Button, Alert, CircularProgress, Box,
  FormControl, InputLabel, Select, MenuItem, FormHelperText, InputAdornment } from '@mui/material';
import ScoreIcon from '@mui/icons-material/Score';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import MenuBookIcon from '@mui/icons-material/MenuBook';

const MarkForm = ({ subjects, onSubmit, onCancel, loading, error }) => {
  const today = new Date().toISOString().split('T')[0];
  const [form, setForm]     = useState({ subject_id: '', score: '', max_score: '100', exam_date: today });
  const [errors, setErrors] = useState({});

  useEffect(() => { setForm({ subject_id: '', score: '', max_score: '100', exam_date: today }); setErrors({}); }, []);

  const validate = () => {
    const e = {};
    if (!form.subject_id) e.subject_id = 'Please select a subject';
    if (form.score === '') e.score = 'Score is required';
    else if (parseFloat(form.score) < 0) e.score = 'Cannot be negative';
    else if (parseFloat(form.score) > parseFloat(form.max_score)) e.score = 'Exceeds max score';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    if (errors[name]) setErrors(er => ({ ...er, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) onSubmit({ ...form, subject_id: parseInt(form.subject_id) });
  };

  return (
    <Box component="form" onSubmit={handleSubmit}>
      {error && <Alert severity="error" sx={{ mb: 2.5, borderRadius: 2 }}>{error}</Alert>}
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <FormControl fullWidth error={!!errors.subject_id}>
            <InputLabel>Subject *</InputLabel>
            <Select name="subject_id" value={form.subject_id} label="Subject *" onChange={handleChange}
              sx={{ borderRadius: 3 }}>
              {subjects.map(s => <MenuItem key={s.id} value={s.id}>{s.name}</MenuItem>)}
            </Select>
            {errors.subject_id && <FormHelperText>{errors.subject_id}</FormHelperText>}
          </FormControl>
        </Grid>
        <Grid item xs={6}>
          <TextField fullWidth label="Score *" name="score" type="number" inputProps={{ step: '0.01', min: 0 }}
            value={form.score} onChange={handleChange} error={!!errors.score} helperText={errors.score}
            InputProps={{ startAdornment: <InputAdornment position="start"><ScoreIcon fontSize="small" sx={{ color: 'text.disabled' }} /></InputAdornment> }} />
        </Grid>
        <Grid item xs={6}>
          <TextField fullWidth label="Max Score" name="max_score" type="number" inputProps={{ step: '0.01', min: 1 }}
            value={form.max_score} onChange={handleChange} />
        </Grid>
        <Grid item xs={12}>
          <TextField fullWidth label="Exam Date" name="exam_date" type="date"
            value={form.exam_date} onChange={handleChange} InputLabelProps={{ shrink: true }}
            InputProps={{ startAdornment: <InputAdornment position="start"><CalendarTodayIcon fontSize="small" sx={{ color: 'text.disabled' }} /></InputAdornment> }} />
        </Grid>
      </Grid>
      <Box sx={{ display: 'flex', gap: 1.5, mt: 3.5 }}>
        <Button fullWidth variant="outlined" onClick={onCancel} disabled={loading}>Cancel</Button>
        <Button fullWidth variant="contained" type="submit" disabled={loading}
          startIcon={loading ? <CircularProgress size={16} color="inherit" /> : null}>
          Add Mark
        </Button>
      </Box>
    </Box>
  );
};

export default MarkForm;

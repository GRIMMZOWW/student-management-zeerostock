import React, { useState, useEffect } from 'react';
import { Grid, TextField, Button, Alert, CircularProgress, Box, InputAdornment } from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import ClassIcon from '@mui/icons-material/Class';
import CakeIcon from '@mui/icons-material/Cake';

const EMPTY = { first_name: '', last_name: '', email: '', phone: '', dob: '', class: '' };

const StudentForm = ({ initial, onSubmit, onCancel, loading, error }) => {
  const [form, setForm]     = useState(EMPTY);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setForm(initial ? {
      first_name: initial.first_name || '',
      last_name:  initial.last_name  || '',
      email:      initial.email      || '',
      phone:      initial.phone      || '',
      dob:        initial.dob ? initial.dob.split('T')[0] : '',
      class:      initial.class      || '',
    } : EMPTY);
    setErrors({});
  }, [initial]);

  const validate = () => {
    const e = {};
    if (!form.first_name.trim()) e.first_name = 'First name is required';
    if (!form.last_name.trim())  e.last_name  = 'Last name is required';
    if (!form.email.trim())      e.email      = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email';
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
    if (validate()) onSubmit(form);
  };

  return (
    <Box component="form" onSubmit={handleSubmit}>
      {error && <Alert severity="error" sx={{ mb: 2.5, borderRadius: 2 }}>{error}</Alert>}
      <Grid container spacing={2}>
        <Grid item xs={6}>
          <TextField fullWidth label="First Name *" name="first_name" value={form.first_name}
            onChange={handleChange} error={!!errors.first_name} helperText={errors.first_name}
            InputProps={{ startAdornment: <InputAdornment position="start"><PersonIcon fontSize="small" sx={{ color: 'text.disabled' }} /></InputAdornment> }} />
        </Grid>
        <Grid item xs={6}>
          <TextField fullWidth label="Last Name *" name="last_name" value={form.last_name}
            onChange={handleChange} error={!!errors.last_name} helperText={errors.last_name}
            InputProps={{ startAdornment: <InputAdornment position="start"><PersonIcon fontSize="small" sx={{ color: 'text.disabled' }} /></InputAdornment> }} />
        </Grid>
        <Grid item xs={12}>
          <TextField fullWidth label="Email *" name="email" type="email" value={form.email}
            onChange={handleChange} error={!!errors.email} helperText={errors.email}
            InputProps={{ startAdornment: <InputAdornment position="start"><EmailIcon fontSize="small" sx={{ color: 'text.disabled' }} /></InputAdornment> }} />
        </Grid>
        <Grid item xs={12}>
          <TextField fullWidth label="Phone Number" name="phone" value={form.phone}
            onChange={handleChange}
            InputProps={{ startAdornment: <InputAdornment position="start"><PhoneIcon fontSize="small" sx={{ color: 'text.disabled' }} /></InputAdornment> }} />
        </Grid>
        <Grid item xs={6}>
          <TextField fullWidth label="Date of Birth" name="dob" type="date" value={form.dob}
            onChange={handleChange} InputLabelProps={{ shrink: true }}
            InputProps={{ startAdornment: <InputAdornment position="start"><CakeIcon fontSize="small" sx={{ color: 'text.disabled' }} /></InputAdornment> }} />
        </Grid>
        <Grid item xs={6}>
          <TextField fullWidth label="Class / Grade" name="class" value={form.class}
            onChange={handleChange} placeholder="e.g. 10th Grade"
            InputProps={{ startAdornment: <InputAdornment position="start"><ClassIcon fontSize="small" sx={{ color: 'text.disabled' }} /></InputAdornment> }} />
        </Grid>
      </Grid>
      <Box sx={{ display: 'flex', gap: 1.5, mt: 3.5 }}>
        <Button fullWidth variant="outlined" onClick={onCancel} disabled={loading}>Cancel</Button>
        <Button fullWidth variant="contained" type="submit" disabled={loading}
          startIcon={loading ? <CircularProgress size={16} color="inherit" /> : null}>
          {initial ? 'Save Changes' : 'Add Student'}
        </Button>
      </Box>
    </Box>
  );
};

export default StudentForm;

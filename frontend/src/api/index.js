import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: { 'Content-Type': 'application/json' },
});

// Response interceptor for consistent error messages
api.interceptors.response.use(
  (res) => res,
  (err) => {
    const message =
      err.response?.data?.message ||
      err.response?.data?.errors?.[0]?.msg ||
      err.message ||
      'Something went wrong';
    return Promise.reject(new Error(message));
  }
);

// ─── Students ────────────────────────────────────────────────────────────────
export const getStudents = (params) =>
  api.get('/students', { params }).then((r) => r.data);

export const getStudent = (id) =>
  api.get(`/students/${id}`).then((r) => r.data);

export const createStudent = (data) =>
  api.post('/students', data).then((r) => r.data);

export const updateStudent = (id, data) =>
  api.put(`/students/${id}`, data).then((r) => r.data);

export const deleteStudent = (id) =>
  api.delete(`/students/${id}`).then((r) => r.data);

// ─── Marks ───────────────────────────────────────────────────────────────────
export const getSubjects = () =>
  api.get('/subjects').then((r) => r.data);

export const addMark = (studentId, data) =>
  api.post(`/students/${studentId}/marks`, data).then((r) => r.data);

export const updateMark = (markId, data) =>
  api.put(`/marks/${markId}`, data).then((r) => r.data);

export const deleteMark = (markId) =>
  api.delete(`/marks/${markId}`).then((r) => r.data);

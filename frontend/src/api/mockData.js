// ============================================================
// api/mockData.js
// Simulated backend API — replace with real Axios calls
// when the backend is running at /api/admin/...
// ============================================================

// ── Mock data ─────────────────────────────────────────────────

export const MOCK_STUDENTS = [
  { id: 1, name: 'Yomna Ben Salah',   email: 'yomna@fst.tn',   project: 'Plateforme Gestion PFE',          status: 'proposé',   avatar: 'YB' },
  { id: 2, name: 'Ons Ahmadi',        email: 'ons@fst.tn',     project: 'Chatbot IA Académique',           status: 'validé',    avatar: 'OA' },
  { id: 3, name: 'Rami Chaabane',     email: 'rami@fst.tn',    project: 'E-Commerce FST',                  status: 'en cours',  avatar: 'RC' },
  { id: 4, name: 'Lina Meddeb',       email: 'lina@fst.tn',    project: 'Système de Vote Électronique',    status: 'proposé',   avatar: 'LM' },
  { id: 5, name: 'Khalil Trabelsi',   email: 'khalil@fst.tn',  project: 'App Mobile Santé',                status: 'proposé',   avatar: 'KT' },
  { id: 6, name: 'Sara Bouzid',       email: 'sara@fst.tn',    project: 'Dashboard Analytics',             status: 'validé',    avatar: 'SB' },
];

export const MOCK_TUTEURS = [
  { id: 1, name: 'Dr. Houda Benali',    email: 'h.benali@fst.tn',   skills: 'Java · Spring · UML',               availability: true,  avatar: 'HB', projects: 1 },
  { id: 2, name: 'Prof. Amine Chaabane',email: 'a.chaabane@fst.tn', skills: 'React · Node.js · Agile',           availability: true,  avatar: 'AC', projects: 2 },
  { id: 3, name: 'Dr. Sami Meddeb',     email: 's.meddeb@fst.tn',   skills: 'Python · ML · TensorFlow',          availability: false, avatar: 'SM', projects: 4 },
  { id: 4, name: 'Prof. Rania Jaziri',  email: 'r.jaziri@fst.tn',   skills: 'Cybersécurité · Réseaux · Linux',   availability: true,  avatar: 'RJ', projects: 0 },
  { id: 5, name: 'Dr. Nizar Touzi',     email: 'n.touzi@fst.tn',    skills: 'DevOps · Docker · CI/CD',           availability: true,  avatar: 'NT', projects: 1 },
];

// ── Simulated async API calls ─────────────────────────────────

const delay = (ms) => new Promise((res) => setTimeout(res, ms));

export const fetchStudents = async () => {
  await delay(600);
  return [...MOCK_STUDENTS];
};

export const fetchTuteurs = async () => {
  await delay(500);
  return [...MOCK_TUTEURS];
};

export const assignTuteur = async (studentId, tuteurId) => {
  await delay(900);
  // Simulate occasional server error (remove in production)
  // if (Math.random() < 0.1) throw new Error('Server error');
  return {
    success: true,
    message: 'Tuteur assigné avec succès.',
    data: { studentId, tuteurId },
  };
};

// ── Real API (uncomment when backend is running) ──────────────
/*
import axios from 'axios';
const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api/admin',
  headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
});

export const fetchStudents = () => API.get('/students').then(r => r.data.data);
export const fetchTuteurs  = () => API.get('/tuteurs').then(r => r.data.data);
export const assignTuteur  = (studentId, tuteurId) =>
  API.post('/assign-tuteur', { studentId, tuteurId }).then(r => r.data);
*/

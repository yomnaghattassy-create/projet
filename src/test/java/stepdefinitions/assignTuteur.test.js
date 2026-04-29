// ============================================================
// Acceptance Tests — SCRUM-21: Assign Tuteur to Project
// Stack: Jest + Supertest
// Run: npm test  (from /backend)
// ============================================================

const request = require('supertest');
const app     = require('../app');   // Express app export
const { sequelize } = require('../config/database');
const User    = require('../models/User');
const Project = require('../models/Project');
const jwt     = require('jsonwebtoken');
const bcrypt  = require('bcrypt');

const JWT_SECRET = process.env.JWT_SECRET || 'test_secret_ci';

// ── Helpers ──────────────────────────────────────────────────
const makeToken = (payload) => jwt.sign(payload, JWT_SECRET, { expiresIn: '1h' });

let coordinatorToken;
let etudiantToken;
let project;
let tuteurAvailable;
let tuteurUnavailable;

// ── Setup: seed test data ────────────────────────────────────
beforeAll(async () => {
  await sequelize.sync({ force: true }); // reset DB for tests

  const hash = await bcrypt.hash('password123', 10);

  // Create coordinator
  const coordinator = await User.create({
    name: 'Admin Test', email: 'admin@test.tn',
    password: hash, role: 'coordinator',
  });
  coordinatorToken = makeToken({ id: coordinator.id, role: 'coordinator' });

  // Create etudiant (for 403 test)
  const etudiant = await User.create({
    name: 'Student Test', email: 'student@test.tn',
    password: hash, role: 'etudiant',
  });
  etudiantToken = makeToken({ id: etudiant.id, role: 'etudiant' });

  // Create tuteurs
  tuteurAvailable = await User.create({
    name: 'Dr. Ben Ali', email: 'benali@test.tn',
    password: hash, role: 'tuteur',
    skills: 'Java, Spring Boot', availability: true,
  });
  tuteurUnavailable = await User.create({
    name: 'Prof. Busy', email: 'busy@test.tn',
    password: hash, role: 'tuteur',
    skills: 'React', availability: false,
  });

  // Create project
  project = await Project.create({
    title: 'Gestion des PFE',
    description: 'Plateforme de suivi.',
    status: 'proposé',
  });
});

afterAll(async () => {
  await sequelize.close();
});

// ════════════════════════════════════════════════════════════
// TEST SUITES
// ════════════════════════════════════════════════════════════

describe('POST /api/admin/assign-tuteur', () => {

  // ── Scenario 1: Happy path ──────────────────────────────
  test('✅ 200 — Successfully assigns an available tuteur', async () => {
    const res = await request(app)
      .post('/api/admin/assign-tuteur')
      .set('Authorization', `Bearer ${coordinatorToken}`)
      .send({ projectId: project.id, tuteurId: tuteurAvailable.id });

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.message).toMatch(/successfully assigned/i);
    expect(res.body.data.tuteurId).toBe(tuteurAvailable.id);

    // Verify DB update
    const updated = await Project.findByPk(project.id);
    expect(updated.tuteurId).toBe(tuteurAvailable.id);
  });

  // ── Scenario 2: Tuteur unavailable ─────────────────────
  test('⚠️ 409 — Rejects when tuteur is not available', async () => {
    const res = await request(app)
      .post('/api/admin/assign-tuteur')
      .set('Authorization', `Bearer ${coordinatorToken}`)
      .send({ projectId: project.id, tuteurId: tuteurUnavailable.id });

    expect(res.statusCode).toBe(409);
    expect(res.body.success).toBe(false);
    expect(res.body.message).toMatch(/not available/i);
  });

  // ── Scenario 3: Project not found ──────────────────────
  test('🔍 404 — Rejects when project does not exist', async () => {
    const res = await request(app)
      .post('/api/admin/assign-tuteur')
      .set('Authorization', `Bearer ${coordinatorToken}`)
      .send({ projectId: 9999, tuteurId: tuteurAvailable.id });

    expect(res.statusCode).toBe(404);
    expect(res.body.message).toMatch(/not found/i);
  });

  // ── Scenario 4: Wrong role ──────────────────────────────
  test('🔒 403 — Rejects non-coordinator role', async () => {
    const res = await request(app)
      .post('/api/admin/assign-tuteur')
      .set('Authorization', `Bearer ${etudiantToken}`)
      .send({ projectId: project.id, tuteurId: tuteurAvailable.id });

    expect(res.statusCode).toBe(403);
    expect(res.body.message).toMatch(/access denied/i);
  });

  // ── Scenario 5: Missing body fields ────────────────────
  test('❌ 400 — Rejects incomplete request body', async () => {
    const res = await request(app)
      .post('/api/admin/assign-tuteur')
      .set('Authorization', `Bearer ${coordinatorToken}`)
      .send({ projectId: project.id }); // missing tuteurId

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toMatch(/required/i);
  });

  // ── Scenario 6: No token ────────────────────────────────
  test('🚫 401 — Rejects request without JWT', async () => {
    const res = await request(app)
      .post('/api/admin/assign-tuteur')
      .send({ projectId: project.id, tuteurId: tuteurAvailable.id });

    expect(res.statusCode).toBe(401);
  });
});

// ── GET routes ──────────────────────────────────────────────
describe('GET /api/admin/projects', () => {
  test('📋 200 — Returns list of all projects', async () => {
    const res = await request(app)
      .get('/api/admin/projects')
      .set('Authorization', `Bearer ${coordinatorToken}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
  });
});

describe('GET /api/admin/tuteurs', () => {
  test('👨‍🏫 200 — Returns only available tuteurs', async () => {
    const res = await request(app)
      .get('/api/admin/tuteurs')
      .set('Authorization', `Bearer ${coordinatorToken}`);

    expect(res.statusCode).toBe(200);
    const tuteurs = res.body.data;
    // All returned tuteurs must be available
    tuteurs.forEach(t => expect(t.availability).toBe(true));
  });
});

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const { v4: uuidv4 } = require('uuid');
const path = require('path');
const fs = require('fs');
const { Pool } = require('pg');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = process.env.PORT || 3000;
const ADMIN_KEY = process.env.ADMIN_KEY || 'admin123';
const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret_change_me';

const pool = new Pool({
  connectionString: (process.env.DATABASE_URL || '').replace(/^﻿/, '').trim(),
  ssl: process.env.VERCEL || process.env.NODE_ENV === 'production'
    ? { rejectUnauthorized: false }
    : false,
});

// ── Paths ─────────────────────────────────────────────────────────────────────
// On Vercel the filesystem is read-only except /tmp
const IS_VERCEL = !!process.env.VERCEL;
const UPLOADS_DIR = IS_VERCEL ? '/tmp/uploads' : path.join(__dirname, 'uploads');
const ADMIN_DIR = path.join(__dirname, 'admin');

// Ensure uploads directory exists
if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR, { recursive: true });

// ── Multer ────────────────────────────────────────────────────────────────────
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOADS_DIR),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `${uuidv4()}${ext}`);
  },
});
const upload = multer({ storage });

// ── Middleware ────────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files
app.use(express.static(__dirname));
app.use('/admin', express.static(ADMIN_DIR));

// Serve uploads — on Vercel files live in /tmp so we use sendFile
app.get('/uploads/:filename', (req, res) => {
  const filePath = path.join(UPLOADS_DIR, path.basename(req.params.filename));
  if (fs.existsSync(filePath)) {
    res.sendFile(filePath);
  } else {
    res.status(404).json({ success: false, message: 'File not found.' });
  }
});

// ── Admin auth middleware ─────────────────────────────────────────────────────
function requireAdmin(req, res, next) {
  const key = req.headers['x-admin-key'];
  if (!key || key !== ADMIN_KEY) {
    return res.status(401).json({ success: false, message: 'Unauthorized' });
  }
  next();
}

// ── JWT auth middleware ───────────────────────────────────────────────────────
function requireAuth(req, res, next) {
  const auth = req.headers['authorization'];
  if (!auth || !auth.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, message: 'Unauthorized' });
  }
  try {
    const payload = jwt.verify(auth.slice(7), JWT_SECRET);
    req.user = payload;
    next();
  } catch {
    return res.status(401).json({ success: false, message: 'Token expired or invalid' });
  }
}

// ── Auth routes ───────────────────────────────────────────────────────────────

// POST /api/auth/register
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password, plan } = req.body;

    // Validate name
    if (!name || !name.trim()) {
      return res.status(400).json({ success: false, message: 'Name is required.' });
    }

    // Validate email
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRe.test(email.trim())) {
      return res.status(400).json({ success: false, message: 'Please enter a valid email address.' });
    }

    // Validate password
    if (!password || password.length < 6) {
      return res.status(400).json({ success: false, message: 'Password must be at least 6 characters.' });
    }

    // Validate plan (default to free)
    const validPlans = ['free', 'monthly', 'yearly'];
    const userPlan = validPlans.includes(plan) ? plan : 'free';

    // Check if email already taken
    const existing = await pool.query('SELECT id FROM users WHERE email = $1', [email.trim().toLowerCase()]);
    if (existing.rows.length > 0) {
      return res.status(409).json({ success: false, message: 'This email is already registered.' });
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 10);

    // Insert user
    const result = await pool.query(
      'INSERT INTO users (name, email, password_hash, plan) VALUES ($1, $2, $3, $4) RETURNING id, name, email, plan, created_at',
      [name.trim(), email.trim().toLowerCase(), passwordHash, userPlan]
    );
    const user = result.rows[0];

    // Create JWT token
    const token = jwt.sign(
      { userId: user.id, email: user.email, plan: user.plan },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      success: true,
      token,
      user: { id: user.id, name: user.name, email: user.email, plan: user.plan },
    });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ success: false, message: 'Server error. Please try again.' });
  }
});

// POST /api/auth/login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required.' });
    }

    // Find user by email
    const result = await pool.query(
      'SELECT id, name, email, password_hash, plan FROM users WHERE email = $1',
      [email.trim().toLowerCase()]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    const user = result.rows[0];

    // Compare password
    const passwordMatch = await bcrypt.compare(password, user.password_hash);
    if (!passwordMatch) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    // Create JWT token
    const token = jwt.sign(
      { userId: user.id, email: user.email, plan: user.plan },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      success: true,
      token,
      user: { id: user.id, name: user.name, email: user.email, plan: user.plan },
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ success: false, message: 'Server error. Please try again.' });
  }
});

// GET /api/auth/me (requires JWT)
app.get('/api/auth/me', requireAuth, async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, name, email, plan, created_at FROM users WHERE id = $1',
      [req.user.userId]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }
    res.json({ success: true, user: result.rows[0] });
  } catch (err) {
    console.error('Me error:', err);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

// ── Public course routes ───────────────────────────────────────────────────────

// GET /api/courses — public, returns only free courses, no file paths
app.get('/api/courses', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, name, description, level, is_free, created_at FROM courses WHERE is_free = true ORDER BY created_at ASC'
    );
    res.json({ success: true, courses: result.rows });
  } catch (err) {
    console.error('Courses error:', err);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

// GET /api/user/courses — requires JWT, returns courses based on plan
app.get('/api/user/courses', requireAuth, async (req, res) => {
  try {
    const userResult = await pool.query(
      'SELECT id, name, email, plan FROM users WHERE id = $1',
      [req.user.userId]
    );
    if (userResult.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }
    const user = userResult.rows[0];

    let query;
    let params;

    if (user.plan === 'free') {
      query = 'SELECT id, name, description, level, is_free, pdf_path, audio_path, created_at FROM courses WHERE is_free = true ORDER BY created_at ASC';
      params = [];
    } else {
      query = 'SELECT id, name, description, level, is_free, pdf_path, audio_path, created_at FROM courses ORDER BY created_at ASC';
      params = [];
    }

    const result = await pool.query(query, params);

    // Add download URLs
    const courses = result.rows.map((course) => ({
      ...course,
      pdfUrl: course.pdf_path ? `/uploads/${course.pdf_path}` : null,
      audioUrl: course.audio_path ? `/uploads/${course.audio_path}` : null,
    }));

    res.json({ success: true, courses, plan: user.plan });
  } catch (err) {
    console.error('User courses error:', err);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

// ── Enrollment route (landing page capture) ───────────────────────────────────

// POST /api/enroll — public, paid plans only (email capture)
app.post('/api/enroll', async (req, res) => {
  try {
    const { name, email, plan } = req.body;

    if (!name || !email || !plan) {
      return res.status(400).json({ success: false, message: 'Name, email and plan are required.' });
    }

    if (!['monthly', 'yearly'].includes(plan)) {
      return res.status(400).json({ success: false, message: 'Plan must be "monthly" or "yearly".' });
    }

    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRe.test(email.trim())) {
      return res.status(400).json({ success: false, message: 'Please enter a valid email address.' });
    }

    // Check if already enrolled
    const existing = await pool.query(
      'SELECT id FROM enrollments WHERE email = $1',
      [email.trim().toLowerCase()]
    );
    if (existing.rows.length > 0) {
      return res.status(409).json({ success: false, message: 'This email is already enrolled.' });
    }

    await pool.query(
      'INSERT INTO enrollments (name, email, plan) VALUES ($1, $2, $3)',
      [name.trim(), email.trim().toLowerCase(), plan]
    );

    res.status(201).json({ success: true, message: 'Enrollment successful! Check your inbox.' });
  } catch (err) {
    console.error('Enroll error:', err);
    res.status(500).json({ success: false, message: 'Server error. Please try again.' });
  }
});

// ── Admin routes ──────────────────────────────────────────────────────────────

// GET /api/admin/stats
app.get('/api/admin/stats', requireAdmin, async (req, res) => {
  try {
    const usersResult = await pool.query(`
      SELECT
        COUNT(*) AS total_users,
        COUNT(CASE WHEN plan = 'free' THEN 1 END) AS free_users,
        COUNT(CASE WHEN plan = 'monthly' THEN 1 END) AS monthly_users,
        COUNT(CASE WHEN plan = 'yearly' THEN 1 END) AS yearly_users
      FROM users
    `);
    const enrollmentsResult = await pool.query('SELECT COUNT(*) AS total FROM enrollments');
    const coursesResult = await pool.query('SELECT COUNT(*) AS total FROM courses');

    const stats = usersResult.rows[0];
    const monthlyUsers = parseInt(stats.monthly_users, 10);
    const yearlyUsers = parseInt(stats.yearly_users, 10);
    const revenueEstimate = monthlyUsers * 10 + yearlyUsers * 100;

    res.json({
      success: true,
      stats: {
        users: parseInt(stats.total_users, 10),
        freeUsers: parseInt(stats.free_users, 10),
        monthlyUsers,
        yearlyUsers,
        enrollments: parseInt(enrollmentsResult.rows[0].total, 10),
        courses: parseInt(coursesResult.rows[0].total, 10),
        revenueEstimate,
      },
    });
  } catch (err) {
    console.error('Admin stats error:', err);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

// GET /api/admin/enrollments?page&limit
app.get('/api/admin/enrollments', requireAdmin, async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit) || 20));
    const offset = (page - 1) * limit;

    const totalResult = await pool.query('SELECT COUNT(*) AS total FROM enrollments');
    const total = parseInt(totalResult.rows[0].total, 10);
    const totalPages = Math.ceil(total / limit) || 1;

    const result = await pool.query(
      'SELECT id, name, email, plan, created_at FROM enrollments ORDER BY created_at DESC LIMIT $1 OFFSET $2',
      [limit, offset]
    );

    res.json({
      success: true,
      enrollments: result.rows,
      page,
      limit,
      total,
      totalPages,
    });
  } catch (err) {
    console.error('Admin enrollments error:', err);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

// GET /api/admin/users?page&limit
app.get('/api/admin/users', requireAdmin, async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit) || 20));
    const offset = (page - 1) * limit;

    const totalResult = await pool.query('SELECT COUNT(*) AS total FROM users');
    const total = parseInt(totalResult.rows[0].total, 10);
    const totalPages = Math.ceil(total / limit) || 1;

    const result = await pool.query(
      'SELECT id, name, email, plan, created_at FROM users ORDER BY created_at DESC LIMIT $1 OFFSET $2',
      [limit, offset]
    );

    res.json({
      success: true,
      users: result.rows,
      page,
      limit,
      total,
      totalPages,
    });
  } catch (err) {
    console.error('Admin users error:', err);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

// GET /api/admin/courses
app.get('/api/admin/courses', requireAdmin, async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, name, description, level, is_free, pdf_path, audio_path, created_at FROM courses ORDER BY created_at DESC'
    );
    res.json({ success: true, courses: result.rows });
  } catch (err) {
    console.error('Admin courses error:', err);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

// POST /api/admin/courses — multipart
app.post(
  '/api/admin/courses',
  requireAdmin,
  upload.fields([{ name: 'pdfFile', maxCount: 1 }, { name: 'audioFile', maxCount: 1 }]),
  async (req, res) => {
    try {
      const { name, description, level } = req.body;

      if (!name || !level) {
        return res.status(400).json({ success: false, message: 'Name and level are required.' });
      }

      const validLevels = ['A1', 'A2', 'B1', 'B2', 'C1'];
      if (!validLevels.includes(level)) {
        return res.status(400).json({ success: false, message: 'Level must be A1, A2, B1, B2, or C1.' });
      }

      const isFree = req.body.isFree === 'true' || req.body.isFree === 'on';

      const pdfFile = req.files && req.files['pdfFile'] ? req.files['pdfFile'][0] : null;
      const audioFile = req.files && req.files['audioFile'] ? req.files['audioFile'][0] : null;

      const pdfPath = pdfFile ? pdfFile.filename : null;
      const audioPath = audioFile ? audioFile.filename : null;

      const result = await pool.query(
        'INSERT INTO courses (name, description, level, is_free, pdf_path, audio_path) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
        [name.trim(), (description || '').trim(), level, isFree, pdfPath, audioPath]
      );

      res.status(201).json({ success: true, message: 'Course created.', course: result.rows[0] });
    } catch (err) {
      console.error('Admin create course error:', err);
      res.status(500).json({ success: false, message: 'Server error.' });
    }
  }
);

// PUT /api/admin/courses/:id — update course (multipart, files optional)
app.put(
  '/api/admin/courses/:id',
  requireAdmin,
  upload.fields([{ name: 'pdfFile', maxCount: 1 }, { name: 'audioFile', maxCount: 1 }]),
  async (req, res) => {
    try {
      const { id } = req.params;
      const { name, description, level } = req.body;

      if (!name || !level) {
        return res.status(400).json({ success: false, message: 'Name and level are required.' });
      }
      const validLevels = ['A1', 'A2', 'B1', 'B2', 'C1'];
      if (!validLevels.includes(level)) {
        return res.status(400).json({ success: false, message: 'Invalid level.' });
      }

      // Fetch existing course
      const existing = await pool.query('SELECT * FROM courses WHERE id = $1', [id]);
      if (existing.rows.length === 0) {
        return res.status(404).json({ success: false, message: 'Course not found.' });
      }
      const course = existing.rows[0];

      const isFree = req.body.isFree === 'true' || req.body.isFree === 'on';

      // Handle new files (delete old ones if replaced)
      const newPdfFile = req.files && req.files['pdfFile'] ? req.files['pdfFile'][0] : null;
      const newAudioFile = req.files && req.files['audioFile'] ? req.files['audioFile'][0] : null;

      let pdfPath = course.pdf_path;
      let audioPath = course.audio_path;

      if (newPdfFile) {
        if (pdfPath) { const old = path.join(UPLOADS_DIR, pdfPath); if (fs.existsSync(old)) fs.unlinkSync(old); }
        pdfPath = newPdfFile.filename;
      }
      if (newAudioFile) {
        if (audioPath) { const old = path.join(UPLOADS_DIR, audioPath); if (fs.existsSync(old)) fs.unlinkSync(old); }
        audioPath = newAudioFile.filename;
      }

      const result = await pool.query(
        'UPDATE courses SET name=$1, description=$2, level=$3, is_free=$4, pdf_path=$5, audio_path=$6 WHERE id=$7 RETURNING *',
        [name.trim(), (description || '').trim(), level, isFree, pdfPath, audioPath, id]
      );

      res.json({ success: true, message: 'Course updated.', course: result.rows[0] });
    } catch (err) {
      console.error('Admin update course error:', err);
      res.status(500).json({ success: false, message: 'Server error.' });
    }
  }
);

// DELETE /api/admin/courses/:id
app.delete('/api/admin/courses/:id', requireAdmin, async (req, res) => {
  try {
    const result = await pool.query(
      'DELETE FROM courses WHERE id = $1 RETURNING *',
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Course not found.' });
    }

    const course = result.rows[0];

    // Delete files from disk
    if (course.pdf_path) {
      const full = path.join(UPLOADS_DIR, course.pdf_path);
      if (fs.existsSync(full)) fs.unlinkSync(full);
    }
    if (course.audio_path) {
      const full = path.join(UPLOADS_DIR, course.audio_path);
      if (fs.existsSync(full)) fs.unlinkSync(full);
    }

    res.json({ success: true, message: 'Course deleted.' });
  } catch (err) {
    console.error('Admin delete course error:', err);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

// POST /api/courses/:id/enroll — auto-enroll user when accessing a course
app.post('/api/courses/:id/enroll', requireAuth, async (req, res) => {
  try {
    await pool.query(
      'INSERT INTO course_enrollments (user_id, course_id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
      [req.user.userId, req.params.id]
    );
    res.json({ success: true });
  } catch (err) {
    console.error('Enroll course error:', err);
    res.status(500).json({ success: false });
  }
});

// GET /api/courses/:id/comments — get comments for a course
app.get('/api/courses/:id/comments', requireAuth, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT c.id, c.content, c.created_at, u.name AS user_name, c.user_id
       FROM comments c JOIN users u ON c.user_id = u.id
       WHERE c.course_id = $1 ORDER BY c.created_at DESC`,
      [req.params.id]
    );
    res.json({ success: true, comments: result.rows });
  } catch (err) {
    console.error('Get comments error:', err);
    res.status(500).json({ success: false });
  }
});

// POST /api/courses/:id/comments — add a comment
app.post('/api/courses/:id/comments', requireAuth, async (req, res) => {
  try {
    const { content } = req.body;
    if (!content || !content.trim()) {
      return res.status(400).json({ success: false, message: 'Comment cannot be empty.' });
    }
    const userResult = await pool.query('SELECT name FROM users WHERE id = $1', [req.user.userId]);
    const result = await pool.query(
      'INSERT INTO comments (user_id, course_id, content) VALUES ($1, $2, $3) RETURNING id, content, created_at, user_id',
      [req.user.userId, req.params.id, content.trim()]
    );
    const comment = { ...result.rows[0], user_name: userResult.rows[0]?.name || 'User' };
    res.status(201).json({ success: true, comment });
  } catch (err) {
    console.error('Post comment error:', err);
    res.status(500).json({ success: false });
  }
});

// DELETE /api/courses/:courseId/comments/:commentId — delete own comment
app.delete('/api/courses/:courseId/comments/:commentId', requireAuth, async (req, res) => {
  try {
    await pool.query(
      'DELETE FROM comments WHERE id = $1 AND user_id = $2',
      [req.params.commentId, req.user.userId]
    );
    res.json({ success: true });
  } catch (err) {
    console.error('Delete comment error:', err);
    res.status(500).json({ success: false });
  }
});

// ── Admin SPA fallback ────────────────────────────────────────────────────────
app.get('/admin', (_req, res) => {
  res.sendFile(path.join(ADMIN_DIR, 'index.html'));
});

// ── Start server ──────────────────────────────────────────────────────────────
if (!IS_VERCEL) {
  app.listen(PORT, () => {
    console.log(`EnglishCoach server running on http://localhost:${PORT}`);
    console.log(`Admin panel: http://localhost:${PORT}/admin`);
  });
}

module.exports = app;

const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const db = require('./db');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const JWT_SECRET = process.env.JWT_SECRET || 'saf_scholarship_secret_key_2024';

// Ensure uploads directory exists
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

// Multer storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`)
});
const upload = multer({ storage });

// --- AUTH ROUTES ---

// Send OTP
app.post('/api/auth/send-otp', (req, res) => {
  const { email } = req.body;
  const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
  const expiresAt = new Date(Date.now() + 10 * 60000); // 10 mins

  db.prepare('DELETE FROM otps WHERE email = ?').run(email);
  db.prepare('INSERT INTO otps (email, code, expires_at) VALUES (?, ?, ?)').run(email, otpCode, expiresAt.toISOString());

  console.log(`[OTP PLATFORM] OTP for ${email}: ${otpCode}`);
  res.json({ message: 'OTP sent successfully (Check server console)' });
});

// Verify OTP & Register/Login
app.post('/api/auth/verify-otp', (req, res) => {
  const { email, code } = req.body;
  
  const otp = db.prepare('SELECT * FROM otps WHERE email = ? AND code = ?').get(email, code);
  
  if (!otp || new Date(otp.expires_at) < new Date()) {
    return res.status(400).json({ error: 'Invalid or expired OTP' });
  }

  db.prepare('DELETE FROM otps WHERE email = ?').run(email);

  // Check if user exists, else create
  let user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
  if (!user) {
    const hashedPassword = bcrypt.hashSync('default_password', 10);
    const result = db.prepare('INSERT INTO users (email, password) VALUES (?, ?)').run(email, hashedPassword);
    user = { id: result.lastInsertRowid, email, role: 'student' };
  }

  const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET);
  res.json({ token, user: { id: user.id, email: user.email, role: user.role } });
});

// --- APPLICATION ROUTES ---

// Middleware to verify JWT
const authenticate = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Unauthorized' });

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

// Save Application Details
app.post('/api/application', authenticate, (req, res) => {
  const { personal, education, performance, family, income, essay, score } = req.body;
  
  const existing = db.prepare('SELECT id FROM applications WHERE user_id = ?').get(req.user.id);
  
  if (existing) {
    db.prepare(`
      UPDATE applications 
      SET personal_details = ?, education_details = ?, performance_details = ?, 
          family_details = ?, income_details = ?, essay = ?, score = ?, updated_at = CURRENT_TIMESTAMP
      WHERE user_id = ?
    `).run(
      JSON.stringify(personal), 
      JSON.stringify(education), 
      JSON.stringify(performance), 
      JSON.stringify(family), 
      JSON.stringify(income), 
      essay, 
      score, 
      req.user.id
    );
  } else {
    db.prepare(`
      INSERT INTO applications (user_id, personal_details, education_details, performance_details, family_details, income_details, essay, score)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      req.user.id,
      JSON.stringify(personal), 
      JSON.stringify(education), 
      JSON.stringify(performance), 
      JSON.stringify(family), 
      JSON.stringify(income), 
      essay, 
      score
    );
  }

  res.json({ message: 'Application saved successfully' });
});

// Get Application Summary
app.get('/api/application/summary', authenticate, (req, res) => {
  const app = db.prepare('SELECT * FROM applications WHERE user_id = ?').get(req.user.id);
  if (!app) return res.status(404).json({ error: 'No application found' });

  const docs = db.prepare('SELECT name, status FROM documents WHERE application_id = ?').all(app.id);

  res.json({
    personal: JSON.parse(app.personal_details),
    performance: JSON.parse(app.performance_details),
    documents: docs
  });
});

// --- DOCUMENT ROUTES ---

// Upload Document
app.post('/api/upload', authenticate, upload.single('file'), (req, res) => {
  const { name } = req.body;
  const application = db.prepare('SELECT id FROM applications WHERE user_id = ?').get(req.user.id);
  
  if (!application) return res.status(400).json({ error: 'Submit application details first' });

  db.prepare('INSERT INTO documents (application_id, name, file_url) VALUES (?, ?, ?)').run(
    application.id,
    name,
    req.file.filename
  );

  res.json({ message: 'Document uploaded successfully', filename: req.file.filename });
});

// Admin: Get all applications
app.get('/api/admin/applications', authenticate, (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });
  const apps = db.prepare('SELECT * FROM applications').all();
  res.json(apps.map(a => ({
    ...a,
    personal: JSON.parse(a.personal_details)
  })));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

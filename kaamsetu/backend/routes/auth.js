import express from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { v4 as uuid } from 'uuid';
import { readDB, writeDB } from '../db.js';

const router = express.Router();

router.post('/send-otp', (req, res) => {
  const { phone } = req.body;
  if (!phone) return res.status(400).json({ message: 'Phone is required' });
  res.json({ message: 'OTP sent successfully', demoOtp: '1234' });
});

router.post('/verify', async (req, res) => {
  const { name, phone, otp, role = 'customer', language = 'hi' } = req.body;
  if (otp !== '1234') return res.status(400).json({ message: 'Invalid demo OTP. Use 1234' });
  const db = readDB();
  let user = db.users.find(u => u.phone === phone);
  if (!user) {
    user = { id: uuid(), name, phone, role, language, skills: [], rating: 4.8, wallet: 0, passwordHash: await bcrypt.hash(phone || 'demo', 8), createdAt: new Date().toISOString() };
    db.users.push(user);
  } else {
    user.name = name || user.name;
    user.role = role || user.role;
    user.language = language || user.language;
  }
  writeDB(db);
  const token = jwt.sign({ id: user.id, phone: user.phone, role: user.role }, process.env.JWT_SECRET || 'kaamsetu_super_secret_demo', { expiresIn: '7d' });
  res.json({ token, user });
});

export default router;

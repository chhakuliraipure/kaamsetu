import express from 'express';
import multer from 'multer';
import { v4 as uuid } from 'uuid';
import { readDB, writeDB } from '../db.js';
import { auth } from '../middleware.js';

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

router.get('/', (req, res) => {
  const db = readDB();
  res.json(db.jobs.sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt)));
});

router.post('/', auth, upload.single('photo'), (req, res) => {
  const db = readDB();
  const { title, category, description, location, budget } = req.body;
  const user = db.users.find(u => u.id === req.user.id);
  const job = {
    id: uuid(), title, category, description, location,
    budget: Number(budget || 0), status: 'open', customerId: req.user.id,
    customerName: user?.name || 'Customer', workerId: null,
    photo: req.file?.filename || null,
    extraAmount: 0, proofPhoto: null,
    createdAt: new Date().toISOString()
  };
  db.jobs.push(job);
  writeDB(db);
  req.app.get('io').emit('new-job', job);
  res.status(201).json(job);
});

router.post('/:id/apply', auth, (req, res) => {
  const db = readDB();
  const job = db.jobs.find(j => j.id === req.params.id);
  if (!job) return res.status(404).json({ message: 'Job not found' });
  if (job.status !== 'open') return res.status(400).json({ message: 'Job already accepted' });
  job.status = 'accepted';
  job.workerId = req.user.id;
  job.acceptedAt = new Date().toISOString();
  writeDB(db);
  req.app.get('io').emit('job-accepted', job);
  res.json(job);
});

router.patch('/:id/status', auth, (req, res) => {
  const db = readDB();
  const job = db.jobs.find(j => j.id === req.params.id);
  if (!job) return res.status(404).json({ message: 'Job not found' });
  job.status = req.body.status || job.status;
  job.updatedAt = new Date().toISOString();
  writeDB(db);
  req.app.get('io').emit('job-status', job);
  res.json(job);
});

router.post('/:id/proof', auth, upload.single('proof'), (req, res) => {
  const db = readDB();
  const job = db.jobs.find(j => j.id === req.params.id);
  if (!job) return res.status(404).json({ message: 'Job not found' });
  job.proofPhoto = req.file?.filename || null;
  job.status = 'awaiting_confirmation';
  writeDB(db);
  req.app.get('io').emit('proof-uploaded', job);
  res.json(job);
});

router.post('/:id/extra-work', auth, (req, res) => {
  const db = readDB();
  const job = db.jobs.find(j => j.id === req.params.id);
  if (!job) return res.status(404).json({ message: 'Job not found' });
  job.extraAmount = Number(req.body.amount || 0);
  job.extraReason = req.body.reason || '';
  job.extraStatus = 'requested';
  writeDB(db);
  req.app.get('io').emit('extra-work-requested', job);
  res.json(job);
});

router.post('/:id/complete', auth, (req, res) => {
  const db = readDB();
  const job = db.jobs.find(j => j.id === req.params.id);
  if (!job) return res.status(404).json({ message: 'Job not found' });
  job.status = 'completed';
  job.completedAt = new Date().toISOString();
  db.payments.push({ id: uuid(), jobId: job.id, amount: (job.budget || 0) + (job.extraAmount || 0), status: 'released', createdAt: new Date().toISOString() });
  writeDB(db);
  req.app.get('io').emit('payment-released', job);
  res.json(job);
});

export default router;

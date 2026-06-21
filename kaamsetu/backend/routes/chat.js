import express from 'express';
import { v4 as uuid } from 'uuid';
import { readDB, writeDB } from '../db.js';
import { auth } from '../middleware.js';

const router = express.Router();

router.get('/:jobId', auth, (req, res) => {
  const db = readDB();
  res.json(db.messages.filter(m => m.jobId === req.params.jobId));
});

router.post('/:jobId', auth, (req, res) => {
  const db = readDB();
  const msg = { id: uuid(), jobId: req.params.jobId, senderId: req.user.id, text: req.body.text, createdAt: new Date().toISOString() };
  db.messages.push(msg);
  writeDB(db);
  req.app.get('io').to(req.params.jobId).emit('message', msg);
  res.status(201).json(msg);
});

export default router;

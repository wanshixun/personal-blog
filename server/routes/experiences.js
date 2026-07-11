const express = require('express');
const db = require('../database');
const { authMiddleware } = require('../middleware');

const router = express.Router();

router.get('/', (req, res) => {
  res.json(db.findAll('experiences'));
});

router.get('/:id', (req, res) => {
  const experience = db.findById('experiences', req.params.id);
  if (!experience) return res.status(404).json({ error: '经历不存在' });
  res.json(experience);
});

router.post('/', authMiddleware, (req, res) => {
  const { company, position, start_date, end_date, description, sort_order } = req.body;
  if (!company || !position) return res.status(400).json({ error: '公司和职位不能为空' });

  const experience = db.insert('experiences', {
    company, position, start_date: start_date || '', end_date: end_date || '',
    description: description || '', sort_order: sort_order || 0,
  });
  res.status(201).json(experience);
});

router.put('/:id', authMiddleware, (req, res) => {
  const existing = db.findById('experiences', req.params.id);
  if (!existing) return res.status(404).json({ error: '经历不存在' });

  const { company, position, start_date, end_date, description, sort_order } = req.body;
  const experience = db.update('experiences', req.params.id, {
    company: company ?? existing.company,
    position: position ?? existing.position,
    start_date: start_date ?? existing.start_date,
    end_date: end_date ?? existing.end_date,
    description: description ?? existing.description,
    sort_order: sort_order ?? existing.sort_order,
  });
  res.json(experience);
});

router.delete('/:id', authMiddleware, (req, res) => {
  if (!db.remove('experiences', req.params.id)) return res.status(404).json({ error: '经历不存在' });
  res.json({ message: '删除成功' });
});

module.exports = router;

const express = require('express');
const db = require('../database');
const { authMiddleware } = require('../middleware');

const router = express.Router();

router.get('/', (req, res) => {
  res.json(db.findAll('projects'));
});

router.get('/:id', (req, res) => {
  const project = db.findById('projects', req.params.id);
  if (!project) return res.status(404).json({ error: '项目不存在' });
  res.json(project);
});

router.post('/', authMiddleware, (req, res) => {
  const { title, description, tech_stack, image_url, demo_url, github_url, sort_order } = req.body;
  if (!title) return res.status(400).json({ error: '项目标题不能为空' });

  const project = db.insert('projects', {
    title, description: description || '', tech_stack: tech_stack || '',
    image_url: image_url || '', demo_url: demo_url || '', github_url: github_url || '',
    sort_order: sort_order || 0,
  });
  res.status(201).json(project);
});

router.put('/:id', authMiddleware, (req, res) => {
  const existing = db.findById('projects', req.params.id);
  if (!existing) return res.status(404).json({ error: '项目不存在' });

  const { title, description, tech_stack, image_url, demo_url, github_url, sort_order } = req.body;
  const project = db.update('projects', req.params.id, {
    title: title ?? existing.title,
    description: description ?? existing.description,
    tech_stack: tech_stack ?? existing.tech_stack,
    image_url: image_url ?? existing.image_url,
    demo_url: demo_url ?? existing.demo_url,
    github_url: github_url ?? existing.github_url,
    sort_order: sort_order ?? existing.sort_order,
  });
  res.json(project);
});

router.delete('/:id', authMiddleware, (req, res) => {
  if (!db.remove('projects', req.params.id)) return res.status(404).json({ error: '项目不存在' });
  res.json({ message: '删除成功' });
});

module.exports = router;

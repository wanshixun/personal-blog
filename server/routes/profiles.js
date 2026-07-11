const express = require('express');
const db = require('../database');
const { authMiddleware } = require('../middleware');

const router = express.Router();

router.get('/', (req, res) => {
  res.json(db.findAll('profiles'));
});

router.get('/:id', (req, res) => {
  const profile = db.findById('profiles', req.params.id);
  if (!profile) return res.status(404).json({ error: '资料不存在' });
  res.json(profile);
});

router.post('/', authMiddleware, (req, res) => {
  const { name, title, avatar, bio, email, phone, location, github, linkedin, website, sort_order } = req.body;
  if (!name) return res.status(400).json({ error: '姓名不能为空' });

  const profile = db.insert('profiles', {
    name, title: title || '', avatar: avatar || '', bio: bio || '',
    email: email || '', phone: phone || '', location: location || '',
    github: github || '', linkedin: linkedin || '', website: website || '',
    sort_order: sort_order || 0,
  });
  res.status(201).json(profile);
});

router.put('/:id', authMiddleware, (req, res) => {
  const existing = db.findById('profiles', req.params.id);
  if (!existing) return res.status(404).json({ error: '资料不存在' });

  const { name, title, avatar, bio, email, phone, location, github, linkedin, website, sort_order } = req.body;
  const profile = db.update('profiles', req.params.id, {
    name: name ?? existing.name,
    title: title ?? existing.title,
    avatar: avatar ?? existing.avatar,
    bio: bio ?? existing.bio,
    email: email ?? existing.email,
    phone: phone ?? existing.phone,
    location: location ?? existing.location,
    github: github ?? existing.github,
    linkedin: linkedin ?? existing.linkedin,
    website: website ?? existing.website,
    sort_order: sort_order ?? existing.sort_order,
  });
  res.json(profile);
});

router.delete('/:id', authMiddleware, (req, res) => {
  if (!db.remove('profiles', req.params.id)) return res.status(404).json({ error: '资料不存在' });
  res.json({ message: '删除成功' });
});

module.exports = router;

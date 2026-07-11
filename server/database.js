const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const DB_PATH = path.join(__dirname, 'data.json');

const defaultData = {
  users: [],
  profiles: [],
  experiences: [],
  projects: [],
  _counters: { users: 0, profiles: 0, experiences: 0, projects: 0 },
};

function load() {
  if (!fs.existsSync(DB_PATH)) {
    return JSON.parse(JSON.stringify(defaultData));
  }
  return JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));
}

function save(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
}

let data = load();

function nextId(table) {
  data._counters[table]++;
  return data._counters[table];
}

function seed() {
  if (data.users.length === 0) {
    data.users.push({
      id: nextId('users'),
      username: 'admin',
      password: bcrypt.hashSync('admin123', 10),
      created_at: new Date().toISOString(),
    });
  }

  if (data.profiles.length === 0) {
    data.profiles.push({
      id: nextId('profiles'),
      name: '张三',
      title: '全栈开发工程师',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
      bio: '热爱编程，专注于 Web 开发与用户体验设计。喜欢探索新技术，乐于分享技术心得。',
      email: 'zhangsan@example.com',
      phone: '',
      location: '北京，中国',
      github: 'https://github.com',
      linkedin: 'https://linkedin.com',
      website: 'https://example.com',
      sort_order: 0,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    });
  }

  if (data.experiences.length === 0) {
    const exps = [
      { company: '科技有限公司', position: '高级前端工程师', start_date: '2022-03', end_date: '至今', description: '负责公司核心产品的前端架构设计与开发，带领团队完成多个重要项目。', sort_order: 0 },
      { company: '互联网创业公司', position: '前端开发工程师', start_date: '2020-06', end_date: '2022-02', description: '参与电商平台开发，负责用户端界面与交互实现。', sort_order: 1 },
      { company: '某大学', position: '计算机科学与技术', start_date: '2016-09', end_date: '2020-06', description: '主修计算机科学，获得优秀毕业生称号。', sort_order: 2 },
    ];
    exps.forEach((e) => {
      data.experiences.push({ id: nextId('experiences'), ...e, created_at: new Date().toISOString(), updated_at: new Date().toISOString() });
    });
  }

  if (data.projects.length === 0) {
    const projs = [
      { title: '个人博客系统', description: '一个现代化的个人博客网站，支持内容管理与后台管理功能。', tech_stack: 'React, Node.js, SQLite', image_url: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400', demo_url: '#', github_url: 'https://github.com', sort_order: 0 },
      { title: '任务管理应用', description: '团队协作任务管理工具，支持看板视图、任务分配与进度追踪。', tech_stack: 'Vue 3, TypeScript, Firebase', image_url: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400', demo_url: '#', github_url: 'https://github.com', sort_order: 1 },
      { title: '天气预报小程序', description: '实时天气预报应用，支持多城市切换与一周天气趋势展示。', tech_stack: '微信小程序, 云开发', image_url: 'https://images.unsplash.com/photo-1592210454359-9043f067919b?w=400', demo_url: '#', github_url: 'https://github.com', sort_order: 2 },
    ];
    projs.forEach((p) => {
      data.projects.push({ id: nextId('projects'), ...p, created_at: new Date().toISOString(), updated_at: new Date().toISOString() });
    });
  }

  save(data);
}

seed();

const db = {
  findAll(table) {
    return [...data[table]].sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0) || a.id - b.id);
  },

  findById(table, id) {
    return data[table].find((item) => item.id === Number(id)) || null;
  },

  findOne(table, predicate) {
    return data[table].find(predicate) || null;
  },

  insert(table, record) {
    const item = { id: nextId(table), ...record, created_at: new Date().toISOString(), updated_at: new Date().toISOString() };
    data[table].push(item);
    save(data);
    return item;
  },

  update(table, id, updates) {
    const index = data[table].findIndex((item) => item.id === Number(id));
    if (index === -1) return null;
    data[table][index] = { ...data[table][index], ...updates, updated_at: new Date().toISOString() };
    save(data);
    return data[table][index];
  },

  remove(table, id) {
    const index = data[table].findIndex((item) => item.id === Number(id));
    if (index === -1) return false;
    data[table].splice(index, 1);
    save(data);
    return true;
  },
};

module.exports = db;

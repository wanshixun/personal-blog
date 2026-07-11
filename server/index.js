const express = require('express');
const cors = require('cors');
const path = require('path');

require('./database');

const authRoutes = require('./routes/auth');
const profileRoutes = require('./routes/profiles');
const experienceRoutes = require('./routes/experiences');
const projectRoutes = require('./routes/projects');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/profiles', profileRoutes);
app.use('/api/experiences', experienceRoutes);
app.use('/api/projects', projectRoutes);

const clientDist = path.join(__dirname, '..', 'client', 'dist');
const fs = require('fs');
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get('*', (req, res) => {
    res.sendFile(path.join(clientDist, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`服务器运行在 http://localhost:${PORT}`);
  console.log('默认管理员账号: admin / admin123');
});

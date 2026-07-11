import { NavLink, Routes, Route, Navigate } from 'react-router-dom';
import AdminProfiles from './AdminProfiles';
import AdminExperiences from './AdminExperiences';
import AdminProjects from './AdminProjects';
import './AdminLayout.css';

const tabs = [
  { path: '/admin/profiles', label: '个人资料' },
  { path: '/admin/experiences', label: '个人经历' },
  { path: '/admin/projects', label: '项目介绍' },
];

export default function AdminLayout() {
  return (
    <div>
      <h1 className="page-title">管理后台</h1>
      <p className="page-subtitle">管理博客的所有内容</p>

      <nav className="admin-tabs">
        {tabs.map((tab) => (
          <NavLink
            key={tab.path}
            to={tab.path}
            className={({ isActive }) => `admin-tab ${isActive ? 'active' : ''}`}
          >
            {tab.label}
          </NavLink>
        ))}
      </nav>

      <Routes>
        <Route path="profiles" element={<AdminProfiles />} />
        <Route path="experiences" element={<AdminExperiences />} />
        <Route path="projects" element={<AdminProjects />} />
        <Route path="*" element={<Navigate to="/admin/profiles" replace />} />
      </Routes>
    </div>
  );
}

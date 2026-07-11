import { NavLink, useNavigate } from 'react-router-dom';
import './Sidebar.css';

const navItems = [
  { path: '/', label: '个人资料', icon: '👤' },
  { path: '/experience', label: '个人经历', icon: '💼' },
  { path: '/projects', label: '项目介绍', icon: '🚀' },
];

export default function Sidebar({ user, onLogout }) {
  const navigate = useNavigate();

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">✦ 我的博客</div>
        <p className="sidebar-tagline">记录成长，分享精彩</p>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <span className="nav-icon">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        {user ? (
          <>
            <button className="nav-item admin-link" onClick={() => navigate('/admin')}>
              <span className="nav-icon">⚙️</span>
              管理后台
            </button>
            <button className="nav-item logout-btn" onClick={onLogout}>
              <span className="nav-icon">🚪</span>
              退出登录
            </button>
          </>
        ) : (
          <button className="nav-item login-link" onClick={() => navigate('/login')}>
            <span className="nav-icon">🔑</span>
            管理员登录
          </button>
        )}
      </div>
    </aside>
  );
}

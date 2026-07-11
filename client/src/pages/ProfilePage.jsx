import { useState, useEffect } from 'react';
import { api } from '../api';
import './ProfilePage.css';

export default function ProfilePage() {
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getProfiles()
      .then(setProfiles)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading">加载中...</div>;
  if (profiles.length === 0) return <div className="empty-state">暂无个人资料</div>;

  const main = profiles[0];

  return (
    <div>
      <h1 className="page-title">个人资料</h1>
      <p className="page-subtitle">关于我的一切</p>

      <div className="profile-hero">
        <img
          className="profile-avatar"
          src={main.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=default'}
          alt={main.name}
        />
        <div className="profile-info">
          <h2>{main.name}</h2>
          <p className="profile-title">{main.title}</p>
          <p className="profile-bio">{main.bio}</p>
        </div>
      </div>

      <div className="profile-details">
        {main.email && (
          <div className="detail-item">
            <span className="detail-label">📧 邮箱</span>
            <a href={`mailto:${main.email}`}>{main.email}</a>
          </div>
        )}
        {main.phone && (
          <div className="detail-item">
            <span className="detail-label">📱 电话</span>
            <span>{main.phone}</span>
          </div>
        )}
        {main.location && (
          <div className="detail-item">
            <span className="detail-label">📍 位置</span>
            <span>{main.location}</span>
          </div>
        )}
        {main.github && (
          <div className="detail-item">
            <span className="detail-label">🐙 GitHub</span>
            <a href={main.github} target="_blank" rel="noreferrer">{main.github}</a>
          </div>
        )}
        {main.linkedin && (
          <div className="detail-item">
            <span className="detail-label">💼 LinkedIn</span>
            <a href={main.linkedin} target="_blank" rel="noreferrer">{main.linkedin}</a>
          </div>
        )}
        {main.website && (
          <div className="detail-item">
            <span className="detail-label">🌐 网站</span>
            <a href={main.website} target="_blank" rel="noreferrer">{main.website}</a>
          </div>
        )}
      </div>

      {profiles.length > 1 && (
        <div className="more-profiles">
          <h3>更多资料</h3>
          {profiles.slice(1).map((p) => (
            <div key={p.id} className="card">
              <h4>{p.name}</h4>
              <p className="profile-title">{p.title}</p>
              <p>{p.bio}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

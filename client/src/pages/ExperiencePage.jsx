import { useState, useEffect } from 'react';
import { api } from '../api';
import './ExperiencePage.css';

export default function ExperiencePage() {
  const [experiences, setExperiences] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getExperiences()
      .then(setExperiences)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading">加载中...</div>;
  if (experiences.length === 0) return <div className="empty-state">暂无经历记录</div>;

  return (
    <div>
      <h1 className="page-title">个人经历</h1>
      <p className="page-subtitle">我的职业与学习历程</p>

      <div className="timeline">
        {experiences.map((exp, index) => (
          <div key={exp.id} className="timeline-item">
            <div className="timeline-dot" />
            {index < experiences.length - 1 && <div className="timeline-line" />}
            <div className="timeline-content card">
              <div className="timeline-header">
                <h3>{exp.position}</h3>
                <span className="timeline-date">
                  {exp.start_date} — {exp.end_date || '至今'}
                </span>
              </div>
              <p className="timeline-company">{exp.company}</p>
              <p className="timeline-desc">{exp.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

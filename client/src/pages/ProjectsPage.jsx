import { useState, useEffect } from 'react';
import { api } from '../api';
import './ProjectsPage.css';

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getProjects()
      .then(setProjects)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading">加载中...</div>;
  if (projects.length === 0) return <div className="empty-state">暂无项目</div>;

  return (
    <div>
      <h1 className="page-title">项目介绍</h1>
      <p className="page-subtitle">我参与和主导的项目作品</p>

      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            {project.image_url && (
              <img className="project-image" src={project.image_url} alt={project.title} />
            )}
            <div className="project-body">
              <h3>{project.title}</h3>
              <p className="project-desc">{project.description}</p>
              {project.tech_stack && (
                <div className="project-tags">
                  {project.tech_stack.split(',').map((tech) => (
                    <span key={tech.trim()} className="tag">{tech.trim()}</span>
                  ))}
                </div>
              )}
              <div className="project-links">
                {project.demo_url && project.demo_url !== '#' && (
                  <a href={project.demo_url} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm">
                    在线预览
                  </a>
                )}
                {project.github_url && (
                  <a href={project.github_url} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">
                    GitHub
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

import { useState, useEffect } from 'react';
import { api } from '../../api';
import Modal from '../../components/Modal';

const emptyForm = {
  title: '', description: '', tech_stack: '', image_url: '', demo_url: '', github_url: '', sort_order: 0,
};

export default function AdminProjects() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const load = () => {
    api.getProjects().then(setItems).catch(console.error).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const openCreate = () => {
    setEditing(null);
    setForm(emptyForm);
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditing(item);
    setForm({ ...item });
    setModalOpen(true);
  };

  const handleSubmit = async () => {
    if (editing) {
      await api.updateProject(editing.id, form);
    } else {
      await api.createProject(form);
    }
    setModalOpen(false);
    load();
  };

  const handleDelete = async (id) => {
    if (!confirm('确定要删除这个项目吗？')) return;
    await api.deleteProject(id);
    load();
  };

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  if (loading) return <div className="loading">加载中...</div>;

  return (
    <div>
      <div className="admin-header">
        <div>
          <h1 className="page-title">项目管理</h1>
          <p className="page-subtitle">增删改查项目介绍</p>
        </div>
        <button className="btn btn-primary" onClick={openCreate}>+ 新增项目</button>
      </div>

      {items.length === 0 ? (
        <div className="empty-state">暂无数据，点击上方按钮新增</div>
      ) : (
        <table className="admin-table">
          <thead>
            <tr>
              <th>项目名称</th>
              <th>技术栈</th>
              <th>描述</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>{item.title}</td>
                <td>{item.tech_stack}</td>
                <td style={{ maxWidth: 300, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {item.description}
                </td>
                <td className="admin-actions">
                  <button className="btn btn-secondary btn-sm" onClick={() => openEdit(item)}>编辑</button>
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(item.id)}>删除</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {modalOpen && (
        <Modal
          title={editing ? '编辑项目' : '新增项目'}
          onClose={() => setModalOpen(false)}
          onSubmit={handleSubmit}
        >
          <div className="form-group">
            <label>项目名称 *</label>
            <input value={form.title} onChange={update('title')} required />
          </div>
          <div className="form-group">
            <label>项目描述</label>
            <textarea value={form.description} onChange={update('description')} rows={3} />
          </div>
          <div className="form-group">
            <label>技术栈（逗号分隔）</label>
            <input value={form.tech_stack} onChange={update('tech_stack')} placeholder="React, Node.js, SQLite" />
          </div>
          <div className="form-group">
            <label>封面图片 URL</label>
            <input value={form.image_url} onChange={update('image_url')} />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>演示链接</label>
              <input value={form.demo_url} onChange={update('demo_url')} />
            </div>
            <div className="form-group">
              <label>GitHub 链接</label>
              <input value={form.github_url} onChange={update('github_url')} />
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

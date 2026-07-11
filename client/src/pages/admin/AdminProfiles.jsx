import { useState, useEffect } from 'react';
import { api } from '../../api';
import Modal from '../../components/Modal';

const emptyForm = {
  name: '', title: '', avatar: '', bio: '', email: '', phone: '',
  location: '', github: '', linkedin: '', website: '', sort_order: 0,
};

export default function AdminProfiles() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const load = () => {
    api.getProfiles().then(setItems).catch(console.error).finally(() => setLoading(false));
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
      await api.updateProfile(editing.id, form);
    } else {
      await api.createProfile(form);
    }
    setModalOpen(false);
    load();
  };

  const handleDelete = async (id) => {
    if (!confirm('确定要删除这条资料吗？')) return;
    await api.deleteProfile(id);
    load();
  };

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  if (loading) return <div className="loading">加载中...</div>;

  return (
    <div>
      <div className="admin-header">
        <div>
          <h1 className="page-title">个人资料管理</h1>
          <p className="page-subtitle">增删改查个人资料信息</p>
        </div>
        <button className="btn btn-primary" onClick={openCreate}>+ 新增资料</button>
      </div>

      {items.length === 0 ? (
        <div className="empty-state">暂无数据，点击上方按钮新增</div>
      ) : (
        <table className="admin-table">
          <thead>
            <tr>
              <th>姓名</th>
              <th>职位</th>
              <th>邮箱</th>
              <th>位置</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.title}</td>
                <td>{item.email}</td>
                <td>{item.location}</td>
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
          title={editing ? '编辑资料' : '新增资料'}
          onClose={() => setModalOpen(false)}
          onSubmit={handleSubmit}
        >
          <div className="form-row">
            <div className="form-group">
              <label>姓名 *</label>
              <input value={form.name} onChange={update('name')} required />
            </div>
            <div className="form-group">
              <label>职位</label>
              <input value={form.title} onChange={update('title')} />
            </div>
          </div>
          <div className="form-group">
            <label>头像 URL</label>
            <input value={form.avatar} onChange={update('avatar')} />
          </div>
          <div className="form-group">
            <label>个人简介</label>
            <textarea value={form.bio} onChange={update('bio')} rows={3} />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>邮箱</label>
              <input value={form.email} onChange={update('email')} />
            </div>
            <div className="form-group">
              <label>电话</label>
              <input value={form.phone} onChange={update('phone')} />
            </div>
          </div>
          <div className="form-group">
            <label>位置</label>
            <input value={form.location} onChange={update('location')} />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>GitHub</label>
              <input value={form.github} onChange={update('github')} />
            </div>
            <div className="form-group">
              <label>LinkedIn</label>
              <input value={form.linkedin} onChange={update('linkedin')} />
            </div>
          </div>
          <div className="form-group">
            <label>个人网站</label>
            <input value={form.website} onChange={update('website')} />
          </div>
        </Modal>
      )}
    </div>
  );
}

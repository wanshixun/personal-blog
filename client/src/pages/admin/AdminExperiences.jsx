import { useState, useEffect } from 'react';
import { api } from '../../api';
import Modal from '../../components/Modal';

const emptyForm = {
  company: '', position: '', start_date: '', end_date: '', description: '', sort_order: 0,
};

export default function AdminExperiences() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const load = () => {
    api.getExperiences().then(setItems).catch(console.error).finally(() => setLoading(false));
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
      await api.updateExperience(editing.id, form);
    } else {
      await api.createExperience(form);
    }
    setModalOpen(false);
    load();
  };

  const handleDelete = async (id) => {
    if (!confirm('确定要删除这条经历吗？')) return;
    await api.deleteExperience(id);
    load();
  };

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  if (loading) return <div className="loading">加载中...</div>;

  return (
    <div>
      <div className="admin-header">
        <div>
          <h1 className="page-title">个人经历管理</h1>
          <p className="page-subtitle">增删改查工作经历与教育背景</p>
        </div>
        <button className="btn btn-primary" onClick={openCreate}>+ 新增经历</button>
      </div>

      {items.length === 0 ? (
        <div className="empty-state">暂无数据，点击上方按钮新增</div>
      ) : (
        <table className="admin-table">
          <thead>
            <tr>
              <th>公司/学校</th>
              <th>职位/专业</th>
              <th>时间</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>{item.company}</td>
                <td>{item.position}</td>
                <td>{item.start_date} — {item.end_date || '至今'}</td>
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
          title={editing ? '编辑经历' : '新增经历'}
          onClose={() => setModalOpen(false)}
          onSubmit={handleSubmit}
        >
          <div className="form-row">
            <div className="form-group">
              <label>公司/学校 *</label>
              <input value={form.company} onChange={update('company')} required />
            </div>
            <div className="form-group">
              <label>职位/专业 *</label>
              <input value={form.position} onChange={update('position')} required />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>开始时间</label>
              <input value={form.start_date} onChange={update('start_date')} placeholder="如 2020-06" />
            </div>
            <div className="form-group">
              <label>结束时间</label>
              <input value={form.end_date} onChange={update('end_date')} placeholder="如 2022-02 或 至今" />
            </div>
          </div>
          <div className="form-group">
            <label>描述</label>
            <textarea value={form.description} onChange={update('description')} rows={4} />
          </div>
        </Modal>
      )}
    </div>
  );
}

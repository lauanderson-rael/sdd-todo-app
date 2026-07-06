'use client';

import { useState } from 'react';
import { Task, TaskPriority } from '@/types';

interface TaskEditModalProps {
  task: Task;
  onSave: (data: Partial<Task>) => Promise<void>;
  onClose: () => void;
}

export default function TaskEditModal({ task, onSave, onClose }: TaskEditModalProps) {
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description ?? '');
  const [priority, setPriority] = useState<TaskPriority>(task.priority);
  const [dueDate, setDueDate] = useState(task.due_date ?? '');
  const [titleError, setTitleError] = useState('');
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTitleError('');
    setSaveError('');

    if (!title.trim()) {
      setTitleError('Título é obrigatório');
      return;
    }

    setSaving(true);
    try {
      await onSave({
        title: title.trim(),
        description: description || null,
        priority,
        due_date: dueDate || null,
      });
      onClose();
    } catch {
      setSaveError('Erro ao salvar. Tente novamente.');
    } finally {
      setSaving(false);
    }
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal">
        <div className="modal-header">
          <h3>Editar Tarefa</h3>
          <button className="btn btn-small btn-outline" onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div>
            <label className="field-label">Título *</label>
            <input
              className={`input ${titleError ? 'input-error' : ''}`}
              placeholder="Título da Tarefa"
              value={title}
              onChange={e => { setTitle(e.target.value); setTitleError(''); }}
              autoFocus
            />
            {titleError && <div className="field-error">{titleError}</div>}
          </div>

          <div>
            <label className="field-label">Descrição</label>
            <input
              className="input"
              placeholder="Descrição (opcional)"
              value={description}
              onChange={e => setDescription(e.target.value)}
            />
          </div>

          <div className="modal-row">
            <div>
              <label className="field-label">Prioridade</label>
              <select className="select" value={priority} onChange={e => setPriority(e.target.value as TaskPriority)}>
                <option value="LOW">Baixa</option>
                <option value="MEDIUM">Média</option>
                <option value="HIGH">Alta</option>
              </select>
            </div>
            <div>
              <label className="field-label">Data de Vencimento</label>
              <input
                type="date"
                className="input"
                value={dueDate}
                onChange={e => setDueDate(e.target.value)}
              />
            </div>
          </div>

          {saveError && <div className="field-error" style={{ marginBottom: '1rem' }}>{saveError}</div>}

          <div className="modal-actions">
            <button type="button" className="btn btn-outline" onClick={onClose} disabled={saving}>
              Cancelar
            </button>
            <button type="submit" className="btn" disabled={saving}>
              {saving ? 'Salvando...' : 'Salvar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

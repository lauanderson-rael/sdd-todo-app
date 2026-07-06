import { useState } from 'react';
import { Task, TaskPriority } from '@/types';

interface TaskFormProps {
  onAdd: (task: Partial<Task>) => void;
}

export default function TaskForm({ onAdd }: TaskFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [priority, setPriority] = useState<TaskPriority>('MEDIUM');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;
    
    setLoading(true);
    await onAdd({
      title,
      description,
      due_date: date,
      priority,
    });
    setLoading(false);
    setTitle('');
    setDescription('');
    setDate('');
    setPriority('MEDIUM');
  };

  return (
    <form onSubmit={handleSubmit} className="card mb-4" style={{ display: 'grid', gap: '1rem', gridTemplateColumns: '1fr 1fr' }}>
      <div style={{ gridColumn: '1 / -1' }}>
        <input 
          className="input" 
          placeholder="Título da Tarefa *" 
          value={title} 
          onChange={e => setTitle(e.target.value)} 
          required 
        />
      </div>
      <div style={{ gridColumn: '1 / -1' }}>
        <input 
          className="input" 
          placeholder="Descrição (opcional)" 
          value={description} 
          onChange={e => setDescription(e.target.value)} 
        />
      </div>
      <div>
        <label className="field-label">Data de Vencimento</label>
        <input 
          type="date" 
          className="input" 
          value={date} 
          onChange={e => setDate(e.target.value)} 
        />
      </div>
      <div>
        <label className="field-label">Prioridade</label>
        <select className="select" value={priority} onChange={e => setPriority(e.target.value as TaskPriority)}>
          <option value="LOW">Baixa</option>
          <option value="MEDIUM">Média</option>
          <option value="HIGH">Alta</option>
        </select>
      </div>
      <div style={{ gridColumn: '1 / -1' }}>
        <button type="submit" className="btn" disabled={loading || !title} style={{ width: '100%' }}>
          {loading ? 'Criando...' : 'Adicionar Tarefa'}
        </button>
      </div>
    </form>
  );
}

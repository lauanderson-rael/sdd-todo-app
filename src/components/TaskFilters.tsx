import { TaskPriority, TaskStatus } from '@/types';

interface TaskFiltersProps {
  status: string;
  priority: string;
  date: string;
  onStatusChange: (status: string) => void;
  onPriorityChange: (priority: string) => void;
  onDateChange: (date: string) => void;
}

export default function TaskFilters({
  status, priority, date, onStatusChange, onPriorityChange, onDateChange
}: TaskFiltersProps) {
  return (
    <div className="card mb-4" style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
      <div style={{ flex: 1, minWidth: '150px' }}>
        <label style={{ fontSize: '0.875rem', marginBottom: '0.25rem', display: 'block' }}>Status</label>
        <select className="select" style={{ marginBottom: 0 }} value={status} onChange={e => onStatusChange(e.target.value)}>
          <option value="">Todos</option>
          <option value="TODO">A Fazer</option>
          <option value="DOING">Fazendo</option>
          <option value="DONE">Feito</option>
        </select>
      </div>
      <div style={{ flex: 1, minWidth: '150px' }}>
        <label style={{ fontSize: '0.875rem', marginBottom: '0.25rem', display: 'block' }}>Prioridade</label>
        <select className="select" style={{ marginBottom: 0 }} value={priority} onChange={e => onPriorityChange(e.target.value)}>
          <option value="">Todas</option>
          <option value="LOW">Baixa</option>
          <option value="MEDIUM">Média</option>
          <option value="HIGH">Alta</option>
        </select>
      </div>
      <div style={{ flex: 1, minWidth: '150px' }}>
        <label style={{ fontSize: '0.875rem', marginBottom: '0.25rem', display: 'block' }}>Data</label>
        <input 
          type="date" 
          className="input" 
          style={{ marginBottom: 0 }}
          value={date} 
          onChange={e => onDateChange(e.target.value)} 
        />
      </div>
      {(status || priority || date) && (
        <div style={{ display: 'flex', alignItems: 'flex-end', height: '100%' }}>
          <button 
            className="btn btn-outline" 
            style={{ marginTop: '1.25rem' }}
            onClick={() => {
              onStatusChange('');
              onPriorityChange('');
              onDateChange('');
            }}
          >
            Limpar Filtros
          </button>
        </div>
      )}
    </div>
  );
}

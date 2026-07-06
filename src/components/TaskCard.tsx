import { Task, TaskPriority } from '@/types';

interface TaskCardProps {
  task: Task;
  onStatusChange: (taskId: number, newStatus: Task['status']) => void;
  onDelete: (taskId: number) => void;
  onEdit?: (task: Task) => void;
  onPriorityChange?: (taskId: number, newPriority: TaskPriority) => void;
}

export default function TaskCard({ task, onStatusChange, onDelete, onEdit, onPriorityChange }: TaskCardProps) {
  const isHighPriority = task.priority === 'HIGH';
  const isMediumPriority = task.priority === 'MEDIUM';

  const priorityClass = isHighPriority
    ? 'priority-high'
    : isMediumPriority
    ? 'priority-medium'
    : 'priority-low';

  return (
    <div className="card" draggable onDragStart={(e) => e.dataTransfer.setData('taskId', task.id.toString())}>
      <div className="flex justify-between items-center mb-2">
        <div className="card-title">{task.title}</div>
        <div className="flex gap-2">
          {onEdit && (
            <button onClick={() => onEdit(task)} className="btn btn-small btn-outline" title="Editar">✎</button>
          )}
          <button onClick={() => onDelete(task.id)} className="btn btn-small btn-outline" title="Excluir">X</button>
        </div>
      </div>
      {task.description && <div className="mb-2" style={{ fontSize: '0.875rem' }}>{task.description}</div>}
      
      <div className="flex justify-between items-center mt-4">
        {task.due_date && <span className="card-date">{task.due_date}</span>}
        {onPriorityChange ? (
          <select
            className={`card-priority ${priorityClass}`}
            value={task.priority}
            onClick={e => e.stopPropagation()}
            onChange={e => onPriorityChange(task.id, e.target.value as TaskPriority)}
          >
            <option value="LOW">Baixa</option>
            <option value="MEDIUM">Média</option>
            <option value="HIGH">Alta</option>
          </select>
        ) : (
          <span className={`card-priority ${priorityClass}`}>{task.priority}</span>
        )}
      </div>

      <div className="flex gap-2 mt-4">
        {task.status !== 'TODO' && (
          <button className="btn btn-small btn-outline" style={{ flex: 1 }} onClick={() => onStatusChange(task.id, 'TODO')}>
            &lt; Fazer
          </button>
        )}
        {task.status !== 'DOING' && (
          <button className="btn btn-small btn-outline" style={{ flex: 1 }} onClick={() => onStatusChange(task.id, 'DOING')}>
            {task.status === 'TODO' ? 'Fazendo >' : '&lt; Fazendo'}
          </button>
        )}
        {task.status !== 'DONE' && (
          <button className="btn btn-small btn-outline" style={{ flex: 1 }} onClick={() => onStatusChange(task.id, 'DONE')}>
            Feito &gt;
          </button>
        )}
      </div>
    </div>
  );
}

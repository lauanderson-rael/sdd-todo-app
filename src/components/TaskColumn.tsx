import { Task, TaskPriority } from '@/types';
import TaskCard from './TaskCard';

interface TaskColumnProps {
  title: string;
  status: Task['status'];
  tasks: Task[];
  onStatusChange: (taskId: number, newStatus: Task['status']) => void;
  onDelete: (taskId: number) => void;
  onEdit?: (task: Task) => void;
  onPriorityChange?: (taskId: number, newPriority: TaskPriority) => void;
}

export default function TaskColumn({ title, status, tasks, onStatusChange, onDelete, onEdit, onPriorityChange }: TaskColumnProps) {
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('taskId');
    if (taskId) {
      onStatusChange(parseInt(taskId, 10), status);
    }
  };

  return (
    <div className="column" onDragOver={handleDragOver} onDrop={handleDrop}>
      <div className="column-header">
        <span>{title}</span>
        <span style={{ opacity: 0.5 }}>{tasks.length}</span>
      </div>
      <div>
        {tasks.map(task => (
          <TaskCard
            key={task.id}
            task={task}
            onStatusChange={onStatusChange}
            onDelete={onDelete}
            onEdit={onEdit}
            onPriorityChange={onPriorityChange}
          />
        ))}
      </div>
    </div>
  );
}

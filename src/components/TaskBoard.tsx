'use client';

import { useEffect, useState, useCallback } from 'react';
import { Task } from '@/types';
import TaskColumn from './TaskColumn';
import TaskForm from './TaskForm';
import TaskFilters from './TaskFilters';

export default function TaskBoard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filters state
  const [filterStatus, setFilterStatus] = useState('');
  const [filterPriority, setFilterPriority] = useState('');
  const [filterDate, setFilterDate] = useState('');

  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (filterStatus) params.append('status', filterStatus);
      if (filterPriority) params.append('priority', filterPriority);
      if (filterDate) params.append('date', filterDate);

      const res = await fetch(`/api/tasks?${params.toString()}`);
      if (!res.ok) throw new Error('Falha ao carregar tarefas');
      const data = await res.json();
      setTasks(data);
    } catch (err) {
      setError('Erro ao carregar dados. Tente novamente.');
    } finally {
      setLoading(false);
    }
  }, [filterStatus, filterPriority, filterDate]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleAddTask = async (newTaskData: Partial<Task>) => {
    try {
      const res = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newTaskData),
      });
      if (res.ok) {
        fetchTasks(); // refresh
      } else {
        alert('Falha ao adicionar tarefa');
      }
    } catch (e) {
      alert('Erro de conexão ao adicionar tarefa');
    }
  };

  const handleStatusChange = async (taskId: number, newStatus: Task['status']) => {
    // Optimistic update
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: newStatus } : t));
    
    try {
      const res = await fetch('/api/tasks', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: taskId, status: newStatus }),
      });
      if (!res.ok) {
        // Revert on failure
        fetchTasks();
        alert('Falha ao atualizar status');
      }
    } catch (e) {
      fetchTasks();
      alert('Erro de conexão ao atualizar status');
    }
  };

  const handleDelete = async (taskId: number) => {
    if (!confirm('Deseja excluir esta tarefa?')) return;
    
    // Optimistic delete
    setTasks(prev => prev.filter(t => t.id !== taskId));
    
    try {
      const res = await fetch(`/api/tasks?id=${taskId}`, { method: 'DELETE' });
      if (!res.ok) {
        fetchTasks();
        alert('Falha ao excluir tarefa');
      }
    } catch (e) {
      fetchTasks();
      alert('Erro de conexão ao excluir tarefa');
    }
  };

  const todoTasks = tasks.filter(t => t.status === 'TODO');
  const doingTasks = tasks.filter(t => t.status === 'DOING');
  const doneTasks = tasks.filter(t => t.status === 'DONE');

  return (
    <div>
      <TaskFilters 
        status={filterStatus}
        priority={filterPriority}
        date={filterDate}
        onStatusChange={setFilterStatus}
        onPriorityChange={setFilterPriority}
        onDateChange={setFilterDate}
      />
      
      <TaskForm onAdd={handleAddTask} />
      
      {error && <div style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>}
      
      {loading && tasks.length === 0 ? (
        <div>Carregando...</div>
      ) : (
        <div className="board">
          <TaskColumn 
            title="A Fazer" 
            status="TODO" 
            tasks={todoTasks} 
            onStatusChange={handleStatusChange} 
            onDelete={handleDelete}
          />
          <TaskColumn 
            title="Fazendo" 
            status="DOING" 
            tasks={doingTasks} 
            onStatusChange={handleStatusChange} 
            onDelete={handleDelete}
          />
          <TaskColumn 
            title="Feito" 
            status="DONE" 
            tasks={doneTasks} 
            onStatusChange={handleStatusChange} 
            onDelete={handleDelete}
          />
        </div>
      )}
    </div>
  );
}

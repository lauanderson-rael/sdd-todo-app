import TaskBoard from '@/components/TaskBoard';

export const metadata = {
  title: 'Gerenciador de Tarefas',
  description: 'Aplicativo minimalista para gerenciar tarefas diárias.',
};

export default function Home() {
  return (
    <div className="container">
      <main>
        <h1 style={{ marginBottom: '2rem' }}>Gerenciador de Tarefas Diárias</h1>
        <TaskBoard />
      </main>
    </div>
  );
}

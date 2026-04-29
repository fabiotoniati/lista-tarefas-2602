import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { TaskForm } from './components/TaskForm';
import { TaskList } from './components/TaskList';
import { Auth } from './components/Auth';
import { useTasks } from './hooks/useTasks';
import { supabase } from './lib/supabase';

function App() {
  const [session, setSession] = useState(null);
  const { tasks, loading, addTask, toggleTask, deleteTask } = useTasks(session);

  useEffect(() => {
    // Pegar sessão atual
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    // Escutar mudanças no estado de autenticação
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleAddTask = async (newTask) => {
    await addTask(newTask);
  };

  const handleToggleTask = async (taskId) => {
    await toggleTask(taskId);
  };

  const handleDeleteTask = async (taskId) => {
    await deleteTask(taskId);
  };

  if (!session) {
    return <Auth />;
  }

  // Stats for the header
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.completed).length;
  const progress = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  return (
    <div className="min-h-screen flex flex-col relative">
      <Header />
      
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-8 md:py-12">
        {/* Progress Overview */}
        <section className="mb-8">
          <div className="flex items-end justify-between mb-2">
            <div>
              <h2 className="text-2xl font-bold text-stone-900">Bom dia! 👋</h2>
              <p className="text-stone-500 mt-1">
                Você tem {tasks.filter(t => !t.completed).length} tarefas pendentes hoje.
              </p>
            </div>
            <div className="text-right hidden sm:block">
              <span className="text-3xl font-bold text-stone-900">{progress}%</span>
              <p className="text-stone-500 text-sm font-medium">Concluído</p>
            </div>
          </div>
          
          <div className="w-full h-2 bg-stone-200 rounded-full overflow-hidden mt-4 hidden sm:block">
            <div 
              className="h-full bg-stone-900 rounded-full transition-all duration-500 ease-out" 
              style={{ width: `${progress}%` }}
            />
          </div>
        </section>

        <TaskForm onAdd={handleAddTask} />
        
        {loading ? (
          <div className="flex flex-col items-center justify-center py-12">
            <div className="w-8 h-8 border-4 border-stone-200 border-t-stone-900 rounded-full animate-spin mb-4" />
            <p className="text-stone-500 font-medium">Carregando suas tarefas...</p>
          </div>
        ) : (
          <TaskList 
            tasks={tasks} 
            onToggle={handleToggleTask} 
            onDelete={handleDeleteTask} 
          />
        )}
      </main>
    </div>
  );
}

export default App;

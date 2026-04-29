import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export function useTasks(session) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  // Buscar tarefas
  const fetchTasks = async () => {
    if (!session?.user) {
      setTasks([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('tasks')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      
      // Mapear snake_case para camelCase se necessário, mas aqui a tabela tem nomes compatíveis
      const mappedTasks = data.map(t => ({
        id: t.id,
        title: t.title,
        category: t.category,
        priority: t.priority,
        dueDate: t.due_date,
        completed: t.completed,
        createdAt: t.created_at
      }));
      
      setTasks(mappedTasks);
    } catch (error) {
      console.error('Erro ao buscar tarefas:', error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [session]);

  // Adicionar tarefa
  const addTask = async (task) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Usuário não autenticado');

      const { data, error } = await supabase
        .from('tasks')
        .insert([{
          title: task.title,
          category: task.category,
          priority: task.priority,
          due_date: task.dueDate || null,
          completed: false,
          user_id: user.id // Garantir que o user_id seja enviado explicitamente
        }])
        .select();

      if (error) throw error;
      
      const newTask = {
        id: data[0].id,
        title: data[0].title,
        category: data[0].category,
        priority: data[0].priority,
        dueDate: data[0].due_date,
        completed: data[0].completed,
        createdAt: data[0].created_at
      };
      
      setTasks([newTask, ...tasks]);
      return { success: true };
    } catch (error) {
      console.error('Erro ao adicionar tarefa:', error.message);
      return { success: false, error };
    }
  };

  // Alternar conclusão
  const toggleTask = async (taskId) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;

    try {
      const { error } = await supabase
        .from('tasks')
        .update({ completed: !task.completed })
        .eq('id', taskId);

      if (error) throw error;
      
      setTasks(tasks.map(t => 
        t.id === taskId ? { ...t, completed: !t.completed } : t
      ));
    } catch (error) {
      console.error('Erro ao atualizar tarefa:', error.message);
    }
  };

  // Excluir tarefa
  const deleteTask = async (taskId) => {
    try {
      const { error } = await supabase
        .from('tasks')
        .delete()
        .eq('id', taskId);

      if (error) throw error;
      
      setTasks(tasks.filter(t => t.id !== taskId));
    } catch (error) {
      console.error('Erro ao excluir tarefa:', error.message);
    }
  };

  return { tasks, loading, addTask, toggleTask, deleteTask, refreshTasks: fetchTasks };
}

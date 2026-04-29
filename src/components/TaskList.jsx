import React, { useState } from 'react';
import { TaskItem } from './TaskItem';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function TaskList({ tasks, onToggle, onDelete }) {
  const [filter, setFilter] = useState('Todas');
  const cn = (...inputs) => twMerge(clsx(inputs));

  const filteredTasks = tasks.filter(task => {
    if (filter === 'Pendentes') return !task.completed;
    if (filter === 'Concluídas') return task.completed;
    return true;
  });

  const filterOptions = ['Todas', 'Pendentes', 'Concluídas'];

  return (
    <section>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-stone-900">Suas Tarefas</h2>
        
        <div className="flex bg-stone-100 p-1 rounded-lg border border-stone-200">
          {filterOptions.map(option => (
            <button
              key={option}
              onClick={() => setFilter(option)}
              className={cn(
                "px-4 py-1.5 text-sm font-medium rounded-md transition-all",
                filter === option 
                  ? "bg-white text-stone-900 shadow-sm" 
                  : "text-stone-500 hover:text-stone-700"
              )}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {filteredTasks.length === 0 ? (
          <div className="text-center py-12 px-4 border border-dashed border-stone-300 rounded-xl bg-stone-50/50">
            <p className="text-stone-500 font-medium">Nenhuma tarefa encontrada.</p>
            <p className="text-stone-400 text-sm mt-1">Crie uma nova tarefa acima ou mude o filtro.</p>
          </div>
        ) : (
          filteredTasks.map(task => (
            <TaskItem 
              key={task.id} 
              task={task} 
              onToggle={onToggle} 
              onDelete={onDelete} 
            />
          ))
        )}
      </div>
    </section>
  );
}

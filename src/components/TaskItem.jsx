import React from 'react';
import { Calendar, Trash2, Check } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function TaskItem({ task, onToggle, onDelete }) {
  const cn = (...inputs) => twMerge(clsx(inputs));

  const priorityColors = {
    'Alta': 'bg-red-50 text-red-700 border-red-200',
    'Média': 'bg-amber-50 text-amber-700 border-amber-200',
    'Baixa': 'bg-blue-50 text-blue-700 border-blue-200',
  };

  const categoryColors = {
    'Trabalho': 'bg-blue-50 text-blue-700 border-blue-200',
    'Pessoal': 'bg-emerald-50 text-emerald-700 border-emerald-200',
    'Estudos': 'bg-violet-50 text-violet-700 border-violet-200',
  };

  const formattedDate = task.dueDate 
    ? format(parseISO(task.dueDate), "d 'de' MMM", { locale: ptBR })
    : null;

  return (
    <article 
      className={cn(
        "glass-card rounded-xl p-4 sm:p-5 flex items-start gap-4 task-hover group",
        task.completed && "opacity-60 bg-stone-50/50"
      )}
    >
      <div className="pt-1">
        <button 
          onClick={() => onToggle(task.id)}
          className={cn(
            "w-5 h-5 rounded border-2 flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-stone-900 focus:ring-offset-2",
            task.completed 
              ? "bg-stone-900 border-stone-900 text-white" 
              : "border-stone-300 hover:border-stone-400 bg-white"
          )}
        >
          {task.completed && <Check size={14} strokeWidth={3} />}
        </button>
      </div>

      <div className="flex-1 min-w-0">
        <h3 className={cn(
          "text-base sm:text-lg font-medium text-stone-900 truncate mb-2",
          task.completed && "line-through text-stone-500"
        )}>
          {task.title}
        </h3>
        
        <div className="flex flex-wrap items-center gap-2">
          <span className={cn(
            "px-2.5 py-0.5 rounded-full text-xs font-medium border uppercase tracking-wider",
            categoryColors[task.category] || "bg-stone-100 text-stone-700 border-stone-200"
          )}>
            {task.category}
          </span>
          
          <span className={cn(
            "px-2.5 py-0.5 rounded-full text-xs font-medium border uppercase tracking-wider",
            priorityColors[task.priority] || "bg-stone-100 text-stone-700 border-stone-200"
          )}>
            {task.priority}
          </span>

          {formattedDate && (
            <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium text-stone-500 bg-stone-100 border border-stone-200">
              <Calendar size={12} />
              {formattedDate}
            </span>
          )}
        </div>
      </div>

      <button 
        onClick={() => onDelete(task.id)}
        className="text-stone-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all p-2 rounded-lg hover:bg-red-50 focus:opacity-100 focus:outline-none"
        aria-label="Excluir tarefa"
      >
        <Trash2 size={18} />
      </button>
    </article>
  );
}

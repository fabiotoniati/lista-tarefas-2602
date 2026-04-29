import React, { useState } from 'react';
import { Plus } from 'lucide-react';

export function TaskForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Trabalho');
  const [priority, setPriority] = useState('Média');
  const [dueDate, setDueDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    onAdd({
      id: crypto.randomUUID(),
      title: title.trim(),
      category,
      priority,
      dueDate,
      completed: false,
      createdAt: new Date().toISOString()
    });

    setTitle('');
    setDueDate('');
  };

  return (
    <form onSubmit={handleSubmit} className="glass-card rounded-xl p-5 mb-8">
      <div className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="O que precisa ser feito?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full bg-stone-50 border border-stone-200 text-stone-900 text-lg rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-stone-900 focus:border-transparent placeholder-stone-400"
        />
        
        <div className="flex flex-wrap gap-4 items-end">
          <div className="flex-1 min-w-[140px]">
            <label className="block text-xs font-medium text-stone-500 mb-1.5 uppercase tracking-wide">Categoria</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-stone-50 border border-stone-200 text-stone-900 text-sm rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-stone-900"
            >
              <option value="Trabalho">Trabalho</option>
              <option value="Pessoal">Pessoal</option>
              <option value="Estudos">Estudos</option>
            </select>
          </div>
          
          <div className="flex-1 min-w-[140px]">
            <label className="block text-xs font-medium text-stone-500 mb-1.5 uppercase tracking-wide">Prioridade</label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="w-full bg-stone-50 border border-stone-200 text-stone-900 text-sm rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-stone-900"
            >
              <option value="Alta">Alta</option>
              <option value="Média">Média</option>
              <option value="Baixa">Baixa</option>
            </select>
          </div>

          <div className="flex-1 min-w-[140px]">
            <label className="block text-xs font-medium text-stone-500 mb-1.5 uppercase tracking-wide">Data de Vencimento</label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full bg-stone-50 border border-stone-200 text-stone-900 text-sm rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-stone-900"
            />
          </div>

          <button
            type="submit"
            disabled={!title.trim()}
            className="h-[42px] px-6 bg-stone-900 hover:bg-stone-800 text-white font-medium rounded-lg flex items-center justify-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Plus size={18} />
            <span className="hidden sm:inline">Adicionar</span>
          </button>
        </div>
      </div>
    </form>
  );
}

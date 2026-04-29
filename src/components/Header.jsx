import React from 'react';
import { LayoutList, BarChart2, Calendar, LogOut } from 'lucide-react';
import { supabase } from '../lib/supabase';

export function Header() {
  const handleSignOut = async () => {
    await supabase.auth.signOut();
  };

  return (
    <header className="bg-white border-b border-stone-200 sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-stone-900 text-white flex items-center justify-center">
            <LayoutList size={18} />
          </div>
          <h1 className="text-xl font-semibold tracking-tight text-stone-900">
            Task<span className="text-stone-400">Flow</span>
          </h1>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <a href="#" className="flex items-center gap-2 text-sm font-medium text-stone-900 border-b-2 border-stone-900 py-5">
            <LayoutList size={16} />
            Tarefas
          </a>
          <a href="#" className="flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-stone-900 transition-colors py-5">
            <BarChart2 size={16} />
            Análises
          </a>
          <a href="#" className="flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-stone-900 transition-colors py-5">
            <Calendar size={16} />
            Calendário
          </a>
        </nav>

        <button 
          onClick={handleSignOut}
          className="flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-red-500 transition-colors"
        >
          <LogOut size={16} />
          <span className="hidden sm:inline">Sair</span>
        </button>
      </div>
    </header>
  );
}

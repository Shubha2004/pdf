import React from 'react';
import { Sun, Moon, FileText } from 'lucide-react';

interface HeaderProps {
    theme: 'light' | 'dark';
    toggleTheme: () => void;
    activeTab: 'standard' | 'compressor';
    setActiveTab: (tab: 'standard' | 'compressor') => void;
}

export default function Header({ theme, toggleTheme, activeTab, setActiveTab }: HeaderProps) {
    return (
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 py-4 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-3">
                <div className="bg-blue-600 p-2 rounded-xl text-white shadow-lg shadow-blue-600/20">
                    <FileText size={20} />
                </div>
                <h1 className="text-xl font-bold tracking-tight">PDF Tools</h1>
            </div>

            <div className="flex bg-slate-100 dark:bg-slate-800/80 p-1.5 rounded-xl shadow-inner self-start sm:self-center">
                <button
                    onClick={() => setActiveTab('standard')}
                    className={`px-5 py-2 text-sm font-semibold rounded-lg transition-all ${activeTab === 'standard' ? 'bg-white dark:bg-slate-700 shadow-sm text-blue-600 dark:text-blue-400' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'}`}
                >
                    Standard Converter
                </button>
                <button
                    onClick={() => setActiveTab('compressor')}
                    className={`px-5 py-2 text-sm font-semibold rounded-lg transition-all ${activeTab === 'compressor' ? 'bg-white dark:bg-slate-700 shadow-sm text-blue-600 dark:text-blue-400' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'}`}
                >
                    Advanced Compressor
                </button>
            </div>

            <button
                onClick={toggleTheme}
                className="p-2.5 rounded-full hover:bg-slate-200 dark:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-300 self-end sm:self-center absolute top-4 right-4 sm:relative sm:top-auto sm:right-auto bg-white/50"
                aria-label="Toggle dark mode"
            >
                {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
        </header>
    );
}

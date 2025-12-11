import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { StorageService } from '../services/storageService';
import { LogOut, BookOpen, Plus } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const user = StorageService.getUser() || { id: 'default_user', username: 'Student' };

  const handleLogout = () => {
    StorageService.logout();
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="bg-surface shadow-sm sticky top-0 z-10 border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
            <BookOpen className="text-primary w-6 h-6" />
            <h1 className="font-bold text-lg text-slate-800 tracking-tight">College Notes</h1>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm text-secondary hidden sm:block">Hello, {user?.username}</span>
            <button
              onClick={handleLogout}
              className="p-2 text-slate-500 hover:text-red-600 transition-colors rounded-full hover:bg-slate-100"
              title="Logout"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-6">
        {children}
      </main>

      {location.pathname === '/' && (
        <button
          onClick={() => navigate('/note/new')}
          className="fixed bottom-6 right-6 w-14 h-14 bg-primary hover:bg-blue-700 text-white rounded-full shadow-lg flex items-center justify-center transition-transform hover:scale-105 active:scale-95 z-20"
          title="Create New Note"
        >
          <Plus className="w-8 h-8" />
        </button>
      )}
    </div>
  );
};
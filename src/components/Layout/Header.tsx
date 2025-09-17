import React from 'react';
import { Bell, Search, Menu, Globe } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

interface HeaderProps {
  onMenuToggle: () => void;
  isSidebarOpen: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onMenuToggle, isSidebarOpen }) => {
  const { user } = useAuth();

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 h-16 flex items-center justify-between px-6 transition-all duration-300" 
            style={{ marginRight: isSidebarOpen ? '256px' : '0' }}>
      
      {/* الجانب الأيسر - زر القائمة والعنوان */}
      <div className="flex items-center space-x-4 space-x-reverse">
        <button
          onClick={onMenuToggle}
          className="lg:hidden p-2 rounded-md hover:bg-gray-100 transition-colors"
        >
          <Menu className="w-5 h-5 text-gray-600" />
        </button>
        
        <div>
          <h2 className="text-xl font-semibold text-gray-900">
            مرحباً، {user?.name}
          </h2>
          <p className="text-sm text-gray-500">
            {new Date().toLocaleDateString('ar-EG', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </p>
        </div>
      </div>

      {/* الجانب الأيمن - البحث والإشعارات */}
      <div className="flex items-center space-x-4 space-x-reverse">
        
        {/* شريط البحث */}
        <div className="relative hidden md:block">
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="البحث في الطلبات..."
            className="w-64 pl-3 pr-10 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-right"
          />
        </div>

        {/* الإشعارات */}
        <div className="relative">
          <button className="p-2 rounded-full hover:bg-gray-100 transition-colors relative">
            <Bell className="w-5 h-5 text-gray-600" />
            <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500"></span>
          </button>
        </div>

        {/* اللغة */}
        <div className="relative">
          <button className="p-2 rounded-full hover:bg-gray-100 transition-colors flex items-center space-x-1 space-x-reverse">
            <Globe className="w-4 h-4 text-gray-600" />
            <span className="text-sm text-gray-600 font-medium">
              {user?.language === 'ar' ? 'عربي' : 'Türkçe'}
            </span>
          </button>
        </div>

        {/* صورة المستخدم */}
        <div className="flex items-center">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center">
            <span className="text-sm font-medium text-white">
              {user?.name.charAt(0)}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};
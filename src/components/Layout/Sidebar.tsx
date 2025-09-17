import React from 'react';
import { useAuth } from '../../hooks/useAuth';
import {
  Home,
  ShoppingBag,
  Users,
  FileText,
  Settings,
  BarChart3,
  Calendar,
  Truck,
  Star,
  LogOut
} from 'lucide-react';

interface SidebarItem {
  id: string;
  label: string;
  icon: React.ComponentType<any>;
  href: string;
  roles: string[];
}

const sidebarItems: SidebarItem[] = [
  {
    id: 'dashboard',
    label: 'لوحة التحكم',
    icon: Home,
    href: '/dashboard',
    roles: ['admin', 'employee', 'jeweler']
  },
  {
    id: 'orders',
    label: 'الطلبات',
    icon: ShoppingBag,
    href: '/orders',
    roles: ['admin', 'employee', 'jeweler']
  },
  {
    id: 'clients',
    label: 'العملاء',
    icon: Users,
    href: '/clients',
    roles: ['admin', 'employee']
  },
  {
    id: 'reports',
    label: 'التقارير',
    icon: BarChart3,
    href: '/reports',
    roles: ['admin']
  },
  {
    id: 'calendar',
    label: 'التقويم',
    icon: Calendar,
    href: '/calendar',
    roles: ['admin', 'employee']
  },
  {
    id: 'shipping',
    label: 'الشحن',
    icon: Truck,
    href: '/shipping',
    roles: ['admin', 'employee']
  },
  {
    id: 'jewelers',
    label: 'الصاغة',
    icon: Star,
    href: '/jewelers',
    roles: ['admin']
  },
  {
    id: 'settings',
    label: 'الإعدادات',
    icon: Settings,
    href: '/settings',
    roles: ['admin']
  }
];

interface SidebarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentPage, setCurrentPage }) => {
  const { user, logout } = useAuth();

  const filteredItems = sidebarItems.filter(item => 
    item.roles.includes(user?.role || '')
  );

  return (
    <div className="bg-slate-900 text-white h-screen w-64 fixed right-0 top-0 shadow-lg z-30">
      {/* شعار النظام */}
      <div className="p-6 border-b border-slate-700">
        <div className="flex items-center space-x-3 space-x-reverse">
          <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-lg flex items-center justify-center">
            <Star className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold">مجوهرات أصلان</h1>
            <p className="text-sm text-slate-400">إدارة المجوهرات</p>
          </div>
        </div>
      </div>

      {/* معلومات المستخدم */}
      <div className="p-4 border-b border-slate-700">
        <div className="flex items-center space-x-3 space-x-reverse">
          <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
            <span className="text-sm font-medium">
              {user?.name.charAt(0)}
            </span>
          </div>
          <div>
            <p className="font-medium text-sm">{user?.name}</p>
            <p className="text-xs text-slate-400">
              {user?.role === 'admin' && 'مدير'}
              {user?.role === 'employee' && 'موظف'}
              {user?.role === 'jeweler' && 'صائغ'}
            </p>
          </div>
        </div>
      </div>

      {/* قائمة التنقل */}
      <nav className="flex-1 p-4 space-y-2">
        {filteredItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              className={`w-full flex items-center space-x-3 space-x-reverse p-3 rounded-lg text-right transition-colors duration-200 ${
                isActive
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* زر تسجيل الخروج */}
      <div className="p-4 border-t border-slate-700">
        <button
          onClick={logout}
          className="w-full flex items-center space-x-3 space-x-reverse p-3 text-right text-slate-300 hover:bg-red-600 hover:text-white rounded-lg transition-colors duration-200"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">تسجيل الخروج</span>
        </button>
      </div>
    </div>
  );
};
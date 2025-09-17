import React from 'react';
import { Plus, FileText, Users, Settings, BarChart3, Calendar } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

interface QuickAction {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<any>;
  color: string;
  roles: string[];
}

const quickActions: QuickAction[] = [
  {
    id: 'new-order',
    title: 'طلب جديد',
    description: 'إنشاء طلب مجوهرات جديد',
    icon: Plus,
    color: 'bg-blue-500 hover:bg-blue-600',
    roles: ['admin', 'employee']
  },
  {
    id: 'view-reports',
    title: 'التقارير',
    description: 'عرض تقارير المبيعات والأرباح',
    icon: BarChart3,
    color: 'bg-green-500 hover:bg-green-600',
    roles: ['admin']
  },
  {
    id: 'manage-clients',
    title: 'إدارة العملاء',
    description: 'إضافة وإدارة بيانات العملاء',
    icon: Users,
    color: 'bg-purple-500 hover:bg-purple-600',
    roles: ['admin', 'employee']
  },
  {
    id: 'calendar',
    title: 'التقويم',
    description: 'مواعيد التسليم والمتابعة',
    icon: Calendar,
    color: 'bg-yellow-500 hover:bg-yellow-600',
    roles: ['admin', 'employee']
  },
  {
    id: 'update-status',
    title: 'تحديث الحالة',
    description: 'تحديث حالة الطلبات الحالية',
    icon: FileText,
    color: 'bg-orange-500 hover:bg-orange-600',
    roles: ['jeweler']
  },
  {
    id: 'settings',
    title: 'الإعدادات',
    description: 'إعدادات النظام والإشعارات',
    icon: Settings,
    color: 'bg-gray-500 hover:bg-gray-600',
    roles: ['admin']
  }
];

export const QuickActions: React.FC = () => {
  const { user } = useAuth();

  const filteredActions = quickActions.filter(action => 
    action.roles.includes(user?.role || '')
  );

  const handleActionClick = (actionId: string) => {
    console.log(`تم النقر على: ${actionId}`);
    // هنا سيتم التنقل للصفحة المناسبة
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">إجراءات سريعة</h3>
      
      <div className="space-y-3">
        {filteredActions.map((action) => {
          const Icon = action.icon;
          
          return (
            <button
              key={action.id}
              onClick={() => handleActionClick(action.id)}
              className="w-full flex items-center space-x-4 space-x-reverse p-4 rounded-lg border border-gray-200 hover:border-gray-300 hover:shadow-sm transition-all duration-200 text-right"
            >
              <div className={`w-10 h-10 ${action.color} rounded-lg flex items-center justify-center transition-colors`}>
                <Icon className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-gray-900">{action.title}</h4>
                <p className="text-sm text-gray-500">{action.description}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* نصائح سريعة */}
      <div className="mt-8 p-4 bg-blue-50 rounded-lg">
        <h4 className="font-medium text-blue-900 mb-2">💡 نصيحة اليوم</h4>
        <p className="text-sm text-blue-700">
          {user?.role === 'admin' && 'راجع التقارير اليومية لمتابعة أداء النظام وضمان جودة الخدمة'}
          {user?.role === 'employee' && 'تأكد من إدخال جميع تفاصيل الطلب بدقة لتجنب الأخطاء'}
          {user?.role === 'jeweler' && 'قم بتحديث حالة الطلبات بانتظام لإبقاء العملاء على اطلاع'}
        </p>
      </div>
    </div>
  );
};
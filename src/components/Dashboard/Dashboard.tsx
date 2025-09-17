import React from 'react';
import { StatsCard } from './StatsCard';
import { RecentOrders } from './RecentOrders';
import { QuickActions } from './QuickActions';
import { 
  ShoppingBag, 
  Clock, 
  CheckCircle, 
  DollarSign, 
  TrendingUp,
  Users,
  Calendar,
  AlertCircle
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

export const Dashboard: React.FC = () => {
  const { user } = useAuth();

  // محاكاة البيانات - في التطبيق الحقيقي ستأتي من API
  const stats = {
    totalOrders: 156,
    newOrders: 12,
    inProgressOrders: 28,
    completedOrders: 116,
    totalRevenue: 125000,
    totalProfit: 35000,
    totalClients: 89,
    pendingDeliveries: 8
  };

  const getStatsForRole = () => {
    const commonStats = [
      {
        title: 'إجمالي الطلبات',
        value: stats.totalOrders,
        icon: ShoppingBag,
        color: 'blue' as const,
        trend: { direction: 'up' as const, value: '+12%' }
      },
      {
        title: 'طلبات جديدة',
        value: stats.newOrders,
        icon: Clock,
        color: 'yellow' as const,
        trend: { direction: 'up' as const, value: '+3' }
      }
    ];

    if (user?.role === 'admin') {
      return [
        ...commonStats,
        {
          title: 'طلبات قيد التنفيذ',
          value: stats.inProgressOrders,
          icon: AlertCircle,
          color: 'purple' as const
        },
        {
          title: 'إجمالي الأرباح',
          value: `${stats.totalProfit.toLocaleString()} د.ب`,
          icon: TrendingUp,
          color: 'green' as const,
          trend: { direction: 'up' as const, value: '+8.5%' }
        },
        {
          title: 'العملاء المسجلين',
          value: stats.totalClients,
          icon: Users,
          color: 'blue' as const
        },
        {
          title: 'في انتظار التسليم',
          value: stats.pendingDeliveries,
          icon: Calendar,
          color: 'red' as const
        }
      ];
    } else if (user?.role === 'employee') {
      return [
        ...commonStats,
        {
          title: 'طلبات مكتملة',
          value: stats.completedOrders,
          icon: CheckCircle,
          color: 'green' as const,
          trend: { direction: 'up' as const, value: '+15' }
        },
        {
          title: 'في انتظار التسليم',
          value: stats.pendingDeliveries,
          icon: Calendar,
          color: 'red' as const
        }
      ];
    } else {
      // صائغ
      return [
        {
          title: 'طلباتي الحالية',
          value: 8,
          icon: ShoppingBag,
          color: 'blue' as const
        },
        {
          title: 'قيد التنفيذ',
          value: 5,
          icon: Clock,
          color: 'yellow' as const
        },
        {
          title: 'جاهزة للتسليم',
          value: 3,
          icon: CheckCircle,
          color: 'green' as const
        }
      ];
    }
  };

  const statsToShow = getStatsForRole();

  return (
    <div className="space-y-8">
      {/* ترحيب */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-2">مرحباً بك، {user?.name}</h1>
            <p className="text-blue-100">
              {user?.role === 'admin' && 'لوحة تحكم المدير - تحكم في جميع جوانب النظام'}
              {user?.role === 'employee' && 'لوحة الموظف - إدارة الطلبات والعملاء'}
              {user?.role === 'jeweler' && 'لوحة الصائغ - تابع طلباتك ونفذها بدقة'}
            </p>
          </div>
          <div className="text-right">
            <p className="text-blue-100">التاريخ</p>
            <p className="font-semibold">
              {new Date().toLocaleDateString('ar-EG', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </p>
          </div>
        </div>
      </div>

      {/* بطاقات الإحصائيات */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statsToShow.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* الطلبات الحديثة */}
        <div className="lg:col-span-2">
          <RecentOrders />
        </div>

        {/* إجراءات سريعة */}
        <div>
          <QuickActions />
        </div>
      </div>
    </div>
  );
};
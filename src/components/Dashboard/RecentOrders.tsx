import React from 'react';
import { Eye, FileText, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

const mockOrders = [
  {
    id: '1',
    orderNumber: 'ORD-2024-001',
    clientName: 'فاطمة أحمد',
    product: 'خاتم ذهب عيار 21',
    status: 'new',
    createdAt: '2024-01-15',
    value: 2500
  },
  {
    id: '2',
    orderNumber: 'ORD-2024-002',
    clientName: 'محمد علي',
    product: 'سوار فضة مع أحجار',
    status: 'in_progress',
    createdAt: '2024-01-14',
    value: 1800
  },
  {
    id: '3',
    orderNumber: 'ORD-2024-003',
    clientName: 'سارة محمود',
    product: 'عقد لؤلؤ طبيعي',
    status: 'ready_for_shipping',
    createdAt: '2024-01-13',
    value: 3200
  },
  {
    id: '4',
    orderNumber: 'ORD-2024-004',
    clientName: 'أحمد خالد',
    product: 'ساعة ذهبية كلاسيكية',
    status: 'awaiting_approval',
    createdAt: '2024-01-12',
    value: 4500
  }
];

const statusConfig = {
  new: { label: 'جديد', color: 'bg-blue-100 text-blue-800', icon: Clock },
  in_progress: { label: 'قيد التنفيذ', color: 'bg-yellow-100 text-yellow-800', icon: AlertCircle },
  ready_for_shipping: { label: 'جاهز للشحن', color: 'bg-green-100 text-green-800', icon: CheckCircle },
  awaiting_approval: { label: 'انتظار موافقة', color: 'bg-purple-100 text-purple-800', icon: Clock }
};

export const RecentOrders: React.FC = () => {
  const { user } = useAuth();

  const getOrdersForRole = () => {
    if (user?.role === 'jeweler') {
      // الصائغ يرى فقط الطلبات المخصصة له
      return mockOrders.filter(order => ['in_progress', 'ready_for_shipping'].includes(order.status));
    }
    return mockOrders;
  };

  const orders = getOrdersForRole();

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">
          {user?.role === 'jeweler' ? 'طلباتي الحالية' : 'الطلبات الحديثة'}
        </h3>
        <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
          عرض الكل
        </button>
      </div>

      <div className="space-y-4">
        {orders.map((order) => {
          const status = statusConfig[order.status as keyof typeof statusConfig];
          const StatusIcon = status.icon;

          return (
            <div key={order.id} className="flex items-center justify-between p-4 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="flex items-center space-x-4 space-x-reverse">
                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                  <FileText className="w-5 h-5 text-gray-600" />
                </div>
                <div>
                  <div className="flex items-center space-x-2 space-x-reverse mb-1">
                    <h4 className="font-medium text-gray-900">{order.orderNumber}</h4>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${status.color} flex items-center space-x-1 space-x-reverse`}>
                      <StatusIcon className="w-3 h-3" />
                      <span>{status.label}</span>
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-1">{order.clientName}</p>
                  <p className="text-xs text-gray-500">{order.product}</p>
                </div>
              </div>

              <div className="text-left">
                {user?.role !== 'jeweler' && (
                  <p className="font-semibold text-gray-900 mb-1">
                    {order.value.toLocaleString()} د.ب
                  </p>
                )}
                <p className="text-xs text-gray-500">
                  {new Date(order.createdAt).toLocaleDateString('ar-EG')}
                </p>
                <button className="mt-2 text-blue-600 hover:text-blue-700">
                  <Eye className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
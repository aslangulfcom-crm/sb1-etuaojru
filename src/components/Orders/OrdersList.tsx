import React, { useState } from 'react';
import { Search, Filter, Eye, Edit, FileText, Plus, Download } from 'lucide-react';
import { OrderStatusBadge } from './OrderStatusBadge';
import { useAuth } from '../../hooks/useAuth';

interface OrdersListProps {
  onViewOrder?: (orderId: string) => void;
  onCreateOrder?: () => void;
  onEditOrder?: (order: any) => void;
}

const mockOrders = [
  {
    id: '1',
    orderNumber: 'ORD-2024-001',
    client: { name: 'فاطمة أحمد', phone: '+966501234567' },
    product: 'خاتم ذهب عيار 21',
    status: 'new',
    assignedJeweler: 'أحمد الصائغ',
    value: 2500,
    createdAt: '2024-01-15',
    mainPdfUrl: '/assets/order-001.pdf'
  },
  {
    id: '2',
    orderNumber: 'ORD-2024-002',
    client: { name: 'محمد علي', phone: '+966507654321' },
    product: 'سوار فضة مع أحجار',
    status: 'in_progress',
    assignedJeweler: 'سارة الصائغة',
    value: 1800,
    createdAt: '2024-01-14',
    mainPdfUrl: '/assets/order-002.pdf'
  },
  {
    id: '3',
    orderNumber: 'ORD-2024-003',
    client: { name: 'سارة محمود', phone: '+966509876543' },
    product: 'عقد لؤلؤ طبيعي',
    status: 'ready_for_shipping',
    assignedJeweler: 'خالد الصائغ',
    value: 3200,
    createdAt: '2024-01-13',
    mainPdfUrl: '/assets/order-003.pdf'
  }
];

export const OrdersList: React.FC<OrdersListProps> = ({ 
  onViewOrder, 
  onCreateOrder, 
  onEditOrder 
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const { user } = useAuth();

  const canSeeFinancial = user?.role === 'admin';
  const canCreateOrder = user?.role === 'admin' || user?.role === 'employee';

  const filteredOrders = mockOrders.filter(order => {
    const matchesSearch = order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.product.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    
    // الصائغ يرى فقط طلباته
    if (user?.role === 'jeweler') {
      return matchesSearch && matchesStatus && ['in_progress', 'ready_for_shipping'].includes(order.status);
    }
    
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* رأس الصفحة */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">الطلبات</h1>
          <p className="text-gray-600 mt-1">إدارة جميع طلبات المجوهرات</p>
        </div>
        
        {canCreateOrder && (
          <button 
            onClick={onCreateOrder}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 space-x-reverse transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>طلب جديد</span>
          </button>
        )}
      </div>

      {/* شريط البحث والفلاتر */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 md:space-x-4 md:space-x-reverse">
          
          {/* البحث */}
          <div className="relative flex-1 max-w-md">
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="البحث في الطلبات..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-3 pr-10 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-right"
            />
          </div>

          {/* فلتر الحالة */}
          <div className="flex items-center space-x-4 space-x-reverse">
            <div className="flex items-center space-x-2 space-x-reverse">
              <Filter className="w-4 h-4 text-gray-500" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">جميع الحالات</option>
                <option value="new">جديد</option>
                <option value="pricing">تحت التسعير</option>
                <option value="awaiting_approval">انتظار موافقة</option>
                <option value="in_progress">قيد التنفيذ</option>
                <option value="ready_for_shipping">جاهز للشحن</option>
                <option value="delivered">تم التسليم</option>
              </select>
            </div>

            <button className="text-gray-600 hover:text-gray-800 p-2 rounded-md hover:bg-gray-100">
              <Download className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* جدول الطلبات */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  الملف الأساسي
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  رقم الطلب
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  العميل
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  المنتج
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  الحالة
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  الصائغ
                </th>
                {canSeeFinancial && (
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    القيمة
                  </th>
                )}
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  التاريخ
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  الإجراءات
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50">
                  
                  {/* عمود الملف الأساسي */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center justify-center">
                      {order.mainPdfUrl ? (
                        <a
                          href={order.mainPdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center w-10 h-10 bg-red-100 hover:bg-red-200 rounded-lg transition-colors"
                          title="عرض الملف الأساسي"
                        >
                          <FileText className="w-5 h-5 text-red-600" />
                        </a>
                      ) : (
                        <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                          <FileText className="w-5 h-5 text-gray-400" />
                        </div>
                      )}
                    </div>
                  </td>

                  {/* رقم الطلب */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{order.orderNumber}</div>
                  </td>

                  {/* العميل */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{order.client.name}</div>
                      <div className="text-sm text-gray-500">{order.client.phone}</div>
                    </div>
                  </td>

                  {/* المنتج */}
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900 max-w-xs truncate" title={order.product}>
                      {order.product}
                    </div>
                  </td>

                  {/* الحالة */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <OrderStatusBadge status={order.status as any} />
                  </td>

                  {/* الصائغ */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{order.assignedJeweler || 'غير محدد'}</div>
                  </td>

                  {/* القيمة */}
                  {canSeeFinancial && (
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        {order.value.toLocaleString()} د.ب
                      </div>
                    </td>
                  )}

                  {/* التاريخ */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-500">
                      {new Date(order.createdAt).toLocaleDateString('ar-EG')}
                    </div>
                  </td>

                  {/* الإجراءات */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <button
                        onClick={() => onViewOrder?.(order.id)}
                        title="عرض التفاصيل"
                        className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      {(user?.role === 'admin' || user?.role === 'employee') && (
                        <button
                          onClick={() => onEditOrder?.(order)}
                          title="تعديل الطلب"
                          className="text-gray-600 hover:text-gray-900 p-1 rounded hover:bg-gray-50"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredOrders.length === 0 && (
          <div className="text-center py-12">
            <FileText className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">لا توجد طلبات</h3>
            <p className="mt-1 text-sm text-gray-500">
              {searchTerm || statusFilter !== 'all' 
                ? 'لا توجد طلبات تطابق معايير البحث'
                : 'لم يتم إنشاء أي طلبات بعد'
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
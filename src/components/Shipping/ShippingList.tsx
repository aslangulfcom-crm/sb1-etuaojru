import React, { useState } from 'react';
import { 
  Truck, 
  Package, 
  MapPin, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  Search, 
  Filter, 
  Eye, 
  Edit, 
  Plus,
  Download,
  RefreshCw,
  Phone,
  User,
  Calendar,
  DollarSign
} from 'lucide-react';
import { OrderStatusBadge } from '../Orders/OrderStatusBadge';
import { useAuth } from '../../hooks/useAuth';

interface ShippingOrder {
  id: string;
  orderNumber: string;
  clientName: string;
  clientPhone: string;
  clientAddress: string;
  productType: string;
  shippingStatus: 'pending' | 'preparing' | 'shipped' | 'delivered' | 'returned';
  trackingNumber?: string;
  shippingCompany?: string;
  shippingCost: number;
  estimatedDelivery: string;
  actualDelivery?: string;
  notes?: string;
  createdAt: string;
}

// بيانات وهمية للشحنات
const mockShippingOrders: ShippingOrder[] = [
  {
    id: '1',
    orderNumber: 'ORD-2024-001',
    clientName: 'فاطمة أحمد محمد',
    clientPhone: '+973-3612-4567',
    clientAddress: 'المنامة، حي السيف، شارع الملك فيصل، مبنى 123، شقة 45',
    productType: 'خاتم ذهب عيار 21',
    shippingStatus: 'shipped',
    trackingNumber: 'BH2024001234',
    shippingCompany: 'البريد البحريني',
    shippingCost: 5,
    estimatedDelivery: '2024-02-15',
    notes: 'يفضل التسليم في المساء بعد الساعة 6',
    createdAt: '2024-01-20T10:30:00Z'
  },
  {
    id: '2',
    orderNumber: 'ORD-2024-002',
    clientName: 'محمد علي السعد',
    clientPhone: '+973-3698-7654',
    clientAddress: 'المحرق، حي الحد، شارع الشيخ عيسى، فيلا 67',
    productType: 'سوار فضة مع أحجار',
    shippingStatus: 'preparing',
    shippingCompany: 'شركة التوصيل السريع',
    shippingCost: 3,
    estimatedDelivery: '2024-02-16',
    createdAt: '2024-01-18T14:20:00Z'
  },
  {
    id: '3',
    orderNumber: 'ORD-2024-003',
    clientName: 'سارة محمود الخالد',
    clientPhone: '+973-3987-6543',
    clientAddress: 'الرفاع، حي الرفاع الشرقي، شارع الأمير سلمان، مجمع 89',
    productType: 'عقد لؤلؤ طبيعي',
    shippingStatus: 'delivered',
    trackingNumber: 'BH2024001235',
    shippingCompany: 'البريد البحريني',
    shippingCost: 7,
    estimatedDelivery: '2024-02-10',
    actualDelivery: '2024-02-10',
    createdAt: '2024-01-15T09:15:00Z'
  },
  {
    id: '4',
    orderNumber: 'ORD-2024-004',
    clientName: 'أحمد خالد الرشيد',
    clientPhone: '+973-3456-7890',
    clientAddress: 'عيسى تاون، حي السلام، شارع الوحدة، بيت 234',
    productType: 'ساعة ذهبية كلاسيكية',
    shippingStatus: 'pending',
    shippingCompany: 'شركة التوصيل السريع',
    shippingCost: 4,
    estimatedDelivery: '2024-02-18',
    notes: 'عنوان صعب الوصول، يرجى الاتصال قبل التسليم',
    createdAt: '2024-01-22T16:45:00Z'
  }
];

const shippingStatusConfig = {
  pending: {
    label: 'في انتظار الشحن',
    color: 'bg-yellow-100 text-yellow-800',
    icon: Clock
  },
  preparing: {
    label: 'قيد التحضير',
    color: 'bg-blue-100 text-blue-800',
    icon: Package
  },
  shipped: {
    label: 'تم الشحن',
    color: 'bg-purple-100 text-purple-800',
    icon: Truck
  },
  delivered: {
    label: 'تم التسليم',
    color: 'bg-green-100 text-green-800',
    icon: CheckCircle
  },
  returned: {
    label: 'مرتجع',
    color: 'bg-red-100 text-red-800',
    icon: AlertCircle
  }
};

export const ShippingList: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | keyof typeof shippingStatusConfig>('all');
  const [selectedOrder, setSelectedOrder] = useState<ShippingOrder | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const { user } = useAuth();

  const canManageShipping = user?.role === 'admin' || user?.role === 'employee';

  const filteredOrders = mockShippingOrders.filter(order => {
    const matchesSearch = order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.trackingNumber?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || order.shippingStatus === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const getStatusStats = () => {
    return {
      total: mockShippingOrders.length,
      pending: mockShippingOrders.filter(o => o.shippingStatus === 'pending').length,
      preparing: mockShippingOrders.filter(o => o.shippingStatus === 'preparing').length,
      shipped: mockShippingOrders.filter(o => o.shippingStatus === 'shipped').length,
      delivered: mockShippingOrders.filter(o => o.shippingStatus === 'delivered').length,
      totalCost: mockShippingOrders.reduce((sum, o) => sum + o.shippingCost, 0)
    };
  };

  const stats = getStatusStats();

  const handleViewDetails = (order: ShippingOrder) => {
    setSelectedOrder(order);
    setShowDetailsModal(true);
  };

  const handleStatusChange = (orderId: string, newStatus: keyof typeof shippingStatusConfig) => {
    console.log('تغيير حالة الشحن:', orderId, newStatus);
    // هنا سيتم تحديث حالة الشحن في قاعدة البيانات
  };

  return (
    <div className="space-y-6">
      {/* رأس الصفحة */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">إدارة الشحن</h1>
          <p className="text-gray-600 mt-1">متابعة وإدارة شحنات الطلبات</p>
        </div>
        
        {canManageShipping && (
          <button 
            onClick={() => setShowAddModal(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 space-x-reverse transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>إضافة شحنة</span>
          </button>
        )}
      </div>

      {/* إحصائيات الشحن */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">إجمالي الشحنات</p>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
            </div>
            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
              <Package className="w-5 h-5 text-gray-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">في انتظار الشحن</p>
              <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
            </div>
            <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Clock className="w-5 h-5 text-yellow-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">قيد التحضير</p>
              <p className="text-2xl font-bold text-blue-600">{stats.preparing}</p>
            </div>
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Package className="w-5 h-5 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">تم الشحن</p>
              <p className="text-2xl font-bold text-purple-600">{stats.shipped}</p>
            </div>
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <Truck className="w-5 h-5 text-purple-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">تم التسليم</p>
              <p className="text-2xl font-bold text-green-600">{stats.delivered}</p>
            </div>
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">تكلفة الشحن</p>
              <p className="text-2xl font-bold text-orange-600">{stats.totalCost} د.ب</p>
            </div>
            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-orange-600" />
            </div>
          </div>
        </div>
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
              placeholder="البحث في الشحنات..."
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
                onChange={(e) => setStatusFilter(e.target.value as any)}
                className="border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">جميع الحالات</option>
                <option value="pending">في انتظار الشحن</option>
                <option value="preparing">قيد التحضير</option>
                <option value="shipped">تم الشحن</option>
                <option value="delivered">تم التسليم</option>
                <option value="returned">مرتجع</option>
              </select>
            </div>

            <div className="flex items-center space-x-2 space-x-reverse">
              <button className="text-gray-600 hover:text-gray-800 p-2 rounded-md hover:bg-gray-100" title="تحديث">
                <RefreshCw className="w-4 h-4" />
              </button>
              <button className="text-gray-600 hover:text-gray-800 p-2 rounded-md hover:bg-gray-100" title="تصدير">
                <Download className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* جدول الشحنات */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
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
                  حالة الشحن
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  رقم التتبع
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  شركة الشحن
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  التكلفة
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  موعد التسليم
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  الإجراءات
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredOrders.map((order) => {
                const statusConfig = shippingStatusConfig[order.shippingStatus];
                const StatusIcon = statusConfig.icon;
                
                return (
                  <tr key={order.id} className="hover:bg-gray-50">
                    
                    {/* رقم الطلب */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{order.orderNumber}</div>
                    </td>

                    {/* العميل */}
                    <td className="px-6 py-4">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{order.clientName}</div>
                        <div className="text-sm text-gray-500 flex items-center space-x-1 space-x-reverse">
                          <Phone className="w-3 h-3" />
                          <span>{order.clientPhone}</span>
                        </div>
                      </div>
                    </td>

                    {/* المنتج */}
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900 max-w-xs truncate" title={order.productType}>
                        {order.productType}
                      </div>
                    </td>

                    {/* حالة الشحن */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusConfig.color}`}>
                        <StatusIcon className="w-3 h-3 ml-1" />
                        {statusConfig.label}
                      </span>
                    </td>

                    {/* رقم التتبع */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      {order.trackingNumber ? (
                        <div className="text-sm font-mono text-blue-600 bg-blue-50 px-2 py-1 rounded">
                          {order.trackingNumber}
                        </div>
                      ) : (
                        <span className="text-sm text-gray-400">غير متوفر</span>
                      )}
                    </td>

                    {/* شركة الشحن */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {order.shippingCompany || 'غير محدد'}
                      </div>
                    </td>

                    {/* التكلفة */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        {order.shippingCost} د.ب
                      </div>
                    </td>

                    {/* موعد التسليم */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {new Date(order.estimatedDelivery).toLocaleDateString('ar-BH')}
                      </div>
                      {order.actualDelivery && (
                        <div className="text-xs text-green-600">
                          تم: {new Date(order.actualDelivery).toLocaleDateString('ar-BH')}
                        </div>
                      )}
                    </td>

                    {/* الإجراءات */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2 space-x-reverse">
                        <button
                          onClick={() => handleViewDetails(order)}
                          title="عرض التفاصيل"
                          className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        {canManageShipping && (
                          <button
                            title="تعديل الشحنة"
                            className="text-gray-600 hover:text-gray-900 p-1 rounded hover:bg-gray-50"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredOrders.length === 0 && (
          <div className="text-center py-12">
            <Truck className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">لا توجد شحنات</h3>
            <p className="mt-1 text-sm text-gray-500">
              {searchTerm || statusFilter !== 'all' 
                ? 'لا توجد شحنات تطابق معايير البحث'
                : 'لم يتم إنشاء أي شحنات بعد'
              }
            </p>
          </div>
        )}
      </div>

      {/* نافذة تفاصيل الشحنة */}
      {showDetailsModal && selectedOrder && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">تفاصيل الشحنة</h3>
                <button
                  onClick={() => setShowDetailsModal(false)}
                  className="text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-100"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-6">
                {/* معلومات الطلب */}
                <div>
                  <h4 className="font-medium text-gray-900 mb-3 flex items-center space-x-2 space-x-reverse">
                    <Package className="w-5 h-5 text-blue-600" />
                    <span>معلومات الطلب</span>
                  </h4>
                  <div className="bg-gray-50 rounded-lg p-4 grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">رقم الطلب</p>
                      <p className="font-medium text-gray-900">{selectedOrder.orderNumber}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">المنتج</p>
                      <p className="font-medium text-gray-900">{selectedOrder.productType}</p>
                    </div>
                  </div>
                </div>

                {/* معلومات العميل */}
                <div>
                  <h4 className="font-medium text-gray-900 mb-3 flex items-center space-x-2 space-x-reverse">
                    <User className="w-5 h-5 text-green-600" />
                    <span>معلومات العميل</span>
                  </h4>
                  <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                    <div>
                      <p className="text-sm text-gray-600">الاسم</p>
                      <p className="font-medium text-gray-900">{selectedOrder.clientName}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">رقم الهاتف</p>
                      <p className="font-medium text-gray-900">{selectedOrder.clientPhone}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">العنوان</p>
                      <p className="font-medium text-gray-900">{selectedOrder.clientAddress}</p>
                    </div>
                  </div>
                </div>

                {/* معلومات الشحن */}
                <div>
                  <h4 className="font-medium text-gray-900 mb-3 flex items-center space-x-2 space-x-reverse">
                    <Truck className="w-5 h-5 text-purple-600" />
                    <span>معلومات الشحن</span>
                  </h4>
                  <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-600">حالة الشحن</p>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${shippingStatusConfig[selectedOrder.shippingStatus].color}`}>
                          {React.createElement(shippingStatusConfig[selectedOrder.shippingStatus].icon, { className: "w-3 h-3 ml-1" })}
                          {shippingStatusConfig[selectedOrder.shippingStatus].label}
                        </span>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">تكلفة الشحن</p>
                        <p className="font-medium text-gray-900">{selectedOrder.shippingCost} د.ب</p>
                      </div>
                    </div>
                    
                    {selectedOrder.trackingNumber && (
                      <div>
                        <p className="text-sm text-gray-600">رقم التتبع</p>
                        <p className="font-mono text-blue-600 bg-blue-50 px-2 py-1 rounded inline-block">
                          {selectedOrder.trackingNumber}
                        </p>
                      </div>
                    )}
                    
                    <div>
                      <p className="text-sm text-gray-600">شركة الشحن</p>
                      <p className="font-medium text-gray-900">{selectedOrder.shippingCompany}</p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-600">موعد التسليم المتوقع</p>
                        <p className="font-medium text-gray-900">
                          {new Date(selectedOrder.estimatedDelivery).toLocaleDateString('ar-BH')}
                        </p>
                      </div>
                      {selectedOrder.actualDelivery && (
                        <div>
                          <p className="text-sm text-gray-600">تاريخ التسليم الفعلي</p>
                          <p className="font-medium text-green-600">
                            {new Date(selectedOrder.actualDelivery).toLocaleDateString('ar-BH')}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* الملاحظات */}
                {selectedOrder.notes && (
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">ملاحظات الشحن</h4>
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                      <p className="text-gray-700">{selectedOrder.notes}</p>
                    </div>
                  </div>
                )}

                {/* إجراءات سريعة */}
                {canManageShipping && selectedOrder.shippingStatus !== 'delivered' && (
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">إجراءات سريعة</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedOrder.shippingStatus === 'pending' && (
                        <button
                          onClick={() => handleStatusChange(selectedOrder.id, 'preparing')}
                          className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded text-sm transition-colors"
                        >
                          بدء التحضير
                        </button>
                      )}
                      {selectedOrder.shippingStatus === 'preparing' && (
                        <button
                          onClick={() => handleStatusChange(selectedOrder.id, 'shipped')}
                          className="px-3 py-1 bg-purple-600 hover:bg-purple-700 text-white rounded text-sm transition-colors"
                        >
                          تم الشحن
                        </button>
                      )}
                      {selectedOrder.shippingStatus === 'shipped' && (
                        <button
                          onClick={() => handleStatusChange(selectedOrder.id, 'delivered')}
                          className="px-3 py-1 bg-green-600 hover:bg-green-700 text-white rounded text-sm transition-colors"
                        >
                          تم التسليم
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex justify-end pt-6 border-t border-gray-200 mt-6">
                <button
                  onClick={() => setShowDetailsModal(false)}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md transition-colors"
                >
                  إغلاق
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
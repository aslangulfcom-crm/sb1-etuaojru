import React, { useState } from 'react';
import { 
  ArrowRight, 
  FileText, 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  Calendar, 
  DollarSign,
  Weight,
  Ruler,
  Package,
  Clock,
  CheckCircle,
  AlertCircle,
  Upload,
  Download,
  Edit,
  Save,
  X,
  Plus,
  Eye,
  MessageSquare,
  Star,
  Truck
} from 'lucide-react';
import { Order, OrderStatus, OrderTimeline, OrderNote, OrderFile } from '../../types';
import { OrderStatusBadge } from './OrderStatusBadge';
import { useAuth } from '../../hooks/useAuth';

interface OrderDetailsProps {
  orderId: string;
  onBack: () => void;
}

// بيانات وهمية للطلب
const mockOrder: Order = {
  id: '1',
  order_number: 'ORD-2024-001',
  client_id: '1',
  client: {
    id: '1',
    name: 'فاطمة أحمد محمد',
    phone: '+973-3612-4567',
    email: 'fatima.ahmed@email.com',
    address: 'المنامة، حي السيف، شارع الملك فيصل',
    created_at: '2024-01-10T10:30:00Z'
  },
  product_type: 'خاتم ذهب',
  weight: 15.5,
  material: 'ذهب عيار 21',
  size: '18',
  description: 'خاتم ذهب عيار 21 مع نقوش إسلامية تقليدية، تصميم كلاسيكي أنيق',
  status: 'in_progress',
  assigned_jeweler_id: '3',
  assigned_jeweler: {
    id: '3',
    name: 'أحمد الصائغ الأول',
    email: 'ahmed.jeweler@aslan.com',
    role: 'jeweler',
    permissions: [],
    language: 'ar',
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z'
  },
  total_price: 2500,
  cost_materials: 1800,
  cost_labor: 400,
  cost_additional: 100,
  profit: 200,
  main_pdf_url: '/assets/order-001.pdf',
  delivery_date: '2024-02-15',
  created_at: '2024-01-15T10:30:00Z',
  updated_at: '2024-01-20T14:20:00Z'
};

const mockTimeline: OrderTimeline[] = [
  {
    id: '1',
    order_id: '1',
    status: 'new',
    user_id: '2',
    user: {
      id: '2',
      name: 'سارة الموظفة',
      email: 'sara@aslan.com',
      role: 'employee',
      permissions: [],
      language: 'ar',
      created_at: '2024-01-01T00:00:00Z',
      updated_at: '2024-01-01T00:00:00Z'
    },
    notes: 'تم إنشاء الطلب وإدخال جميع التفاصيل',
    created_at: '2024-01-15T10:30:00Z'
  },
  {
    id: '2',
    order_id: '1',
    status: 'pricing',
    user_id: '1',
    user: {
      id: '1',
      name: 'محمد المدير',
      email: 'admin@aslan.com',
      role: 'admin',
      permissions: [],
      language: 'ar',
      created_at: '2024-01-01T00:00:00Z',
      updated_at: '2024-01-01T00:00:00Z'
    },
    notes: 'تم تحديد التكاليف والسعر النهائي',
    created_at: '2024-01-15T14:20:00Z'
  },
  {
    id: '3',
    order_id: '1',
    status: 'awaiting_approval',
    user_id: '2',
    user: {
      id: '2',
      name: 'سارة الموظفة',
      email: 'sara@aslan.com',
      role: 'employee',
      permissions: [],
      language: 'ar',
      created_at: '2024-01-01T00:00:00Z',
      updated_at: '2024-01-01T00:00:00Z'
    },
    notes: 'تم إرسال العرض للعميل وننتظر الموافقة',
    created_at: '2024-01-16T09:15:00Z'
  },
  {
    id: '4',
    order_id: '1',
    status: 'in_progress',
    user_id: '3',
    user: {
      id: '3',
      name: 'أحمد الصائغ الأول',
      email: 'ahmed.jeweler@aslan.com',
      role: 'jeweler',
      permissions: [],
      language: 'ar',
      created_at: '2024-01-01T00:00:00Z',
      updated_at: '2024-01-01T00:00:00Z'
    },
    notes: 'تم استلام الطلب وبدء العمل عليه',
    created_at: '2024-01-18T11:00:00Z'
  }
];

const mockNotes: OrderNote[] = [
  {
    id: '1',
    order_id: '1',
    user_id: '2',
    user: {
      id: '2',
      name: 'سارة الموظفة',
      email: 'sara@aslan.com',
      role: 'employee',
      permissions: [],
      language: 'ar',
      created_at: '2024-01-01T00:00:00Z',
      updated_at: '2024-01-01T00:00:00Z'
    },
    note: 'العميلة تفضل النقوش الإسلامية التقليدية وتريد التصميم أن يكون أنيقاً وبسيطاً',
    visibility: 'public',
    created_at: '2024-01-15T10:35:00Z'
  },
  {
    id: '2',
    order_id: '1',
    user_id: '1',
    user: {
      id: '1',
      name: 'محمد المدير',
      email: 'admin@aslan.com',
      role: 'admin',
      permissions: [],
      language: 'ar',
      created_at: '2024-01-01T00:00:00Z',
      updated_at: '2024-01-01T00:00:00Z'
    },
    note: 'هامش الربح منخفض نسبياً، يمكن تحسينه في الطلبات القادمة',
    visibility: 'internal',
    created_at: '2024-01-15T14:25:00Z'
  },
  {
    id: '3',
    order_id: '1',
    user_id: '3',
    user: {
      id: '3',
      name: 'أحمد الصائغ الأول',
      email: 'ahmed.jeweler@aslan.com',
      role: 'jeweler',
      permissions: [],
      language: 'ar',
      created_at: '2024-01-01T00:00:00Z',
      updated_at: '2024-01-01T00:00:00Z'
    },
    note: 'التصميم واضح ومفهوم، سأحتاج إلى 10 أيام عمل لإنجازه بالجودة المطلوبة',
    visibility: 'public',
    created_at: '2024-01-18T11:05:00Z'
  }
];

const mockFiles: OrderFile[] = [
  {
    id: '1',
    order_id: '1',
    file_path: '/assets/order-001-main.pdf',
    file_name: 'التصميم الأساسي.pdf',
    file_type: 'pdf',
    uploaded_by: '2',
    created_at: '2024-01-15T10:30:00Z'
  },
  {
    id: '2',
    order_id: '1',
    file_path: '/assets/order-001-sketch.jpg',
    file_name: 'رسم تخطيطي.jpg',
    file_type: 'sketch',
    uploaded_by: '3',
    created_at: '2024-01-18T11:10:00Z'
  },
  {
    id: '3',
    order_id: '1',
    file_path: '/assets/order-001-progress.jpg',
    file_name: 'صورة التقدم.jpg',
    file_type: 'image',
    uploaded_by: '3',
    created_at: '2024-01-20T09:30:00Z'
  }
];

export const OrderDetails: React.FC<OrderDetailsProps> = ({ orderId, onBack }) => {
  const [activeTab, setActiveTab] = useState<'details' | 'timeline' | 'notes' | 'files'>('details');
  const [isEditing, setIsEditing] = useState(false);
  const [newNote, setNewNote] = useState('');
  const [noteVisibility, setNoteVisibility] = useState<'public' | 'internal'>('public');
  const [showAddFile, setShowAddFile] = useState(false);
  const { user } = useAuth();

  const canSeeFinancial = user?.role === 'admin';
  const canEdit = user?.role === 'admin' || user?.role === 'employee';
  const canAddNotes = true; // جميع المستخدمين يمكنهم إضافة ملاحظات

  const handleStatusChange = (newStatus: OrderStatus) => {
    console.log('تغيير حالة الطلب إلى:', newStatus);
    // هنا سيتم تحديث حالة الطلب في قاعدة البيانات
  };

  const handleAddNote = () => {
    if (newNote.trim()) {
      console.log('إضافة ملاحظة جديدة:', { note: newNote, visibility: noteVisibility });
      setNewNote('');
      // هنا سيتم إضافة الملاحظة إلى قاعدة البيانات
    }
  };

  const getStatusActions = () => {
    const currentStatus = mockOrder.status;
    const actions = [];

    if (user?.role === 'admin' || user?.role === 'employee') {
      if (currentStatus === 'new') {
        actions.push({ status: 'pricing', label: 'بدء التسعير', color: 'bg-purple-600' });
      } else if (currentStatus === 'pricing') {
        actions.push({ status: 'awaiting_approval', label: 'إرسال للعميل', color: 'bg-yellow-600' });
      } else if (currentStatus === 'awaiting_approval') {
        actions.push({ status: 'in_progress', label: 'إرسال للصائغ', color: 'bg-orange-600' });
      } else if (currentStatus === 'ready_for_shipping') {
        actions.push({ status: 'delivered', label: 'تم التسليم', color: 'bg-green-600' });
      }
    }

    if (user?.role === 'jeweler' && currentStatus === 'in_progress') {
      actions.push({ status: 'ready_for_shipping', label: 'جاهز للشحن', color: 'bg-green-600' });
    }

    return actions;
  };

  return (
    <div className="space-y-6">
      {/* رأس الصفحة */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4 space-x-reverse">
          <button
            onClick={onBack}
            className="flex items-center space-x-2 space-x-reverse text-gray-600 hover:text-gray-800 transition-colors"
          >
            <ArrowRight className="w-5 h-5" />
            <span>العودة للطلبات</span>
          </button>
          <div className="h-6 w-px bg-gray-300"></div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{mockOrder.order_number}</h1>
            <p className="text-gray-600">تفاصيل الطلب</p>
          </div>
        </div>

        <div className="flex items-center space-x-3 space-x-reverse">
          <OrderStatusBadge status={mockOrder.status} />
          {canEdit && (
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="flex items-center space-x-2 space-x-reverse px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
            >
              {isEditing ? <Save className="w-4 h-4" /> : <Edit className="w-4 h-4" />}
              <span>{isEditing ? 'حفظ' : 'تعديل'}</span>
            </button>
          )}
        </div>
      </div>

      {/* إجراءات سريعة لتغيير الحالة */}
      {getStatusActions().length > 0 && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <h3 className="text-sm font-medium text-gray-700 mb-3">إجراءات سريعة</h3>
          <div className="flex items-center space-x-3 space-x-reverse">
            {getStatusActions().map((action, index) => (
              <button
                key={index}
                onClick={() => handleStatusChange(action.status as OrderStatus)}
                className={`px-4 py-2 ${action.color} hover:opacity-90 text-white rounded-lg transition-colors text-sm font-medium`}
              >
                {action.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* التبويبات */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 space-x-reverse px-6">
            {[
              { id: 'details', label: 'التفاصيل', icon: FileText },
              { id: 'timeline', label: 'الجدول الزمني', icon: Clock },
              { id: 'notes', label: 'الملاحظات', icon: MessageSquare },
              { id: 'files', label: 'المرفقات', icon: Upload }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center space-x-2 space-x-reverse py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-6">
          {/* تبويب التفاصيل */}
          {activeTab === 'details' && (
            <div className="space-y-8">
              {/* معلومات العميل */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2 space-x-reverse">
                  <User className="w-5 h-5 text-blue-600" />
                  <span>معلومات العميل</span>
                </h3>
                <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                  <div className="flex items-center space-x-3 space-x-reverse">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                      <span className="text-lg font-bold text-white">
                        {mockOrder.client.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{mockOrder.client.name}</h4>
                      <p className="text-sm text-gray-600">عميل #{mockOrder.client.id}</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <Phone className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-900">{mockOrder.client.phone}</span>
                    </div>
                    {mockOrder.client.email && (
                      <div className="flex items-center space-x-2 space-x-reverse">
                        <Mail className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-900">{mockOrder.client.email}</span>
                      </div>
                    )}
                    {mockOrder.client.address && (
                      <div className="flex items-start space-x-2 space-x-reverse md:col-span-2">
                        <MapPin className="w-4 h-4 text-gray-400 mt-1" />
                        <span className="text-gray-900">{mockOrder.client.address}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* تفاصيل المنتج */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2 space-x-reverse">
                  <Package className="w-5 h-5 text-yellow-600" />
                  <span>تفاصيل المنتج</span>
                </h3>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">نوع المنتج</p>
                      <p className="font-semibold text-gray-900">{mockOrder.product_type}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">الوزن</p>
                      <div className="flex items-center space-x-1 space-x-reverse">
                        <Weight className="w-4 h-4 text-gray-400" />
                        <span className="font-semibold text-gray-900">{mockOrder.weight} جرام</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">الخامة</p>
                      <p className="font-semibold text-gray-900">{mockOrder.material}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">المقاس</p>
                      <div className="flex items-center space-x-1 space-x-reverse">
                        <Ruler className="w-4 h-4 text-gray-400" />
                        <span className="font-semibold text-gray-900">{mockOrder.size}</span>
                      </div>
                    </div>
                  </div>
                  
                  {mockOrder.description && (
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <p className="text-sm text-gray-600 mb-2">الوصف</p>
                      <p className="text-gray-900">{mockOrder.description}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* المعلومات المالية - للمدير فقط */}
              {canSeeFinancial && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2 space-x-reverse">
                    <DollarSign className="w-5 h-5 text-green-600" />
                    <span>المعلومات المالية</span>
                  </h3>
                  <div className="bg-green-50 rounded-lg p-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                      <div>
                        <p className="text-sm text-green-700">تكلفة المواد</p>
                        <p className="font-bold text-green-900">{mockOrder.cost_materials.toLocaleString()} د.ب</p>
                      </div>
                      <div>
                        <p className="text-sm text-green-700">تكلفة العمالة</p>
                        <p className="font-bold text-green-900">{mockOrder.cost_labor.toLocaleString()} د.ب</p>
                      </div>
                      <div>
                        <p className="text-sm text-green-700">تكاليف إضافية</p>
                        <p className="font-bold text-green-900">{mockOrder.cost_additional.toLocaleString()} د.ب</p>
                      </div>
                      <div>
                        <p className="text-sm text-green-700">السعر النهائي</p>
                        <p className="font-bold text-green-900">{mockOrder.total_price.toLocaleString()} د.ب</p>
                      </div>
                      <div>
                        <p className="text-sm text-green-700">صافي الربح</p>
                        <p className="font-bold text-green-900">{mockOrder.profit.toLocaleString()} د.ب</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* معلومات إضافية */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2 space-x-reverse">
                  <Calendar className="w-5 h-5 text-purple-600" />
                  <span>معلومات إضافية</span>
                </h3>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">تاريخ الإنشاء</p>
                      <p className="font-semibold text-gray-900">
                        {new Date(mockOrder.created_at).toLocaleDateString('ar-BH')}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">موعد التسليم المتوقع</p>
                      <p className="font-semibold text-gray-900">
                        {mockOrder.delivery_date ? new Date(mockOrder.delivery_date).toLocaleDateString('ar-BH') : 'غير محدد'}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">الصائغ المسؤول</p>
                      <div className="flex items-center space-x-2 space-x-reverse">
                        <Star className="w-4 h-4 text-yellow-500" />
                        <span className="font-semibold text-gray-900">
                          {mockOrder.assigned_jeweler?.name || 'غير محدد'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* تبويب الجدول الزمني */}
          {activeTab === 'timeline' && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-6">الجدول الزمني للطلب</h3>
              <div className="relative">
                {mockTimeline.map((item, index) => {
                  const isLast = index === mockTimeline.length - 1;
                  return (
                    <div key={item.id} className="relative flex items-start space-x-4 space-x-reverse pb-8">
                      {!isLast && (
                        <div className="absolute right-6 top-10 w-px h-full bg-gray-200"></div>
                      )}
                      
                      <div className="relative flex-shrink-0">
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                          <OrderStatusBadge status={item.status} />
                        </div>
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-semibold text-gray-900">
                              تغيير الحالة إلى: <OrderStatusBadge status={item.status} />
                            </h4>
                            <span className="text-sm text-gray-500">
                              {new Date(item.created_at).toLocaleDateString('ar-BH')} - {new Date(item.created_at).toLocaleTimeString('ar-BH', { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>
                          
                          <div className="flex items-center space-x-2 space-x-reverse mb-2">
                            <div className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center">
                              <span className="text-xs font-medium text-gray-600">
                                {item.user.name.charAt(0)}
                              </span>
                            </div>
                            <span className="text-sm text-gray-600">{item.user.name}</span>
                            <span className="text-xs text-gray-400">
                              ({item.user.role === 'admin' ? 'مدير' : item.user.role === 'employee' ? 'موظف' : 'صائغ'})
                            </span>
                          </div>
                          
                          {item.notes && (
                            <p className="text-gray-700 text-sm">{item.notes}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* تبويب الملاحظات */}
          {activeTab === 'notes' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">الملاحظات</h3>
                {canAddNotes && (
                  <span className="text-sm text-gray-500">
                    {mockNotes.length} ملاحظة
                  </span>
                )}
              </div>

              {/* إضافة ملاحظة جديدة */}
              {canAddNotes && (
                <div className="bg-blue-50 rounded-lg p-4">
                  <h4 className="font-medium text-blue-900 mb-3">إضافة ملاحظة جديدة</h4>
                  <div className="space-y-3">
                    <textarea
                      value={newNote}
                      onChange={(e) => setNewNote(e.target.value)}
                      placeholder="اكتب ملاحظتك هنا..."
                      rows={3}
                      className="w-full px-3 py-2 border border-blue-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-right resize-none"
                    />
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4 space-x-reverse">
                        <label className="flex items-center space-x-2 space-x-reverse">
                          <input
                            type="radio"
                            name="visibility"
                            value="public"
                            checked={noteVisibility === 'public'}
                            onChange={(e) => setNoteVisibility(e.target.value as 'public' | 'internal')}
                            className="text-blue-600"
                          />
                          <span className="text-sm text-gray-700">ظاهرة للعميل</span>
                        </label>
                        <label className="flex items-center space-x-2 space-x-reverse">
                          <input
                            type="radio"
                            name="visibility"
                            value="internal"
                            checked={noteVisibility === 'internal'}
                            onChange={(e) => setNoteVisibility(e.target.value as 'public' | 'internal')}
                            className="text-blue-600"
                          />
                          <span className="text-sm text-gray-700">داخلية فقط</span>
                        </label>
                      </div>
                      
                      <button
                        onClick={handleAddNote}
                        disabled={!newNote.trim()}
                        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white rounded-md transition-colors text-sm font-medium"
                      >
                        إضافة ملاحظة
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* قائمة الملاحظات */}
              <div className="space-y-4">
                {mockNotes.map((note) => (
                  <div key={note.id} className={`border rounded-lg p-4 ${
                    note.visibility === 'internal' ? 'bg-red-50 border-red-200' : 'bg-white border-gray-200'
                  }`}>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3 space-x-reverse">
                        <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                          <span className="text-sm font-medium text-gray-600">
                            {note.user.name.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{note.user.name}</p>
                          <p className="text-xs text-gray-500">
                            {note.user.role === 'admin' ? 'مدير' : note.user.role === 'employee' ? 'موظف' : 'صائغ'}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2 space-x-reverse">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          note.visibility === 'internal' 
                            ? 'bg-red-100 text-red-800' 
                            : 'bg-green-100 text-green-800'
                        }`}>
                          {note.visibility === 'internal' ? 'داخلية' : 'ظاهرة'}
                        </span>
                        <span className="text-sm text-gray-500">
                          {new Date(note.created_at).toLocaleDateString('ar-BH')}
                        </span>
                      </div>
                    </div>
                    
                    <p className="text-gray-700">{note.note}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* تبويب المرفقات */}
          {activeTab === 'files' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">المرفقات</h3>
                <div className="flex items-center space-x-3 space-x-reverse">
                  <span className="text-sm text-gray-500">
                    {mockFiles.length} ملف
                  </span>
                  {canEdit && (
                    <button
                      onClick={() => setShowAddFile(true)}
                      className="flex items-center space-x-2 space-x-reverse px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm"
                    >
                      <Plus className="w-4 h-4" />
                      <span>إضافة ملف</span>
                    </button>
                  )}
                </div>
              </div>

              {/* الملف الأساسي */}
              {mockOrder.main_pdf_url && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h4 className="font-medium text-blue-900 mb-3 flex items-center space-x-2 space-x-reverse">
                    <FileText className="w-5 h-5" />
                    <span>الملف الأساسي</span>
                  </h4>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3 space-x-reverse">
                      <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                        <FileText className="w-6 h-6 text-red-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">التصميم الأساسي.pdf</p>
                        <p className="text-sm text-gray-600">ملف PDF أساسي</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <button className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors">
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* باقي المرفقات */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {mockFiles.map((file) => {
                  const getFileIcon = () => {
                    switch (file.file_type) {
                      case 'pdf': return <FileText className="w-6 h-6 text-red-600" />;
                      case 'image': return <Eye className="w-6 h-6 text-green-600" />;
                      case 'sketch': return <Edit className="w-6 h-6 text-purple-600" />;
                      default: return <FileText className="w-6 h-6 text-gray-600" />;
                    }
                  };

                  const getFileTypeLabel = () => {
                    switch (file.file_type) {
                      case 'pdf': return 'ملف PDF';
                      case 'image': return 'صورة';
                      case 'sketch': return 'رسم تخطيطي';
                      default: return 'ملف';
                    }
                  };

                  return (
                    <div key={file.id} className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between mb-3">
                        <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                          {getFileIcon()}
                        </div>
                        <div className="flex items-center space-x-1 space-x-reverse">
                          <button className="p-1 text-gray-600 hover:bg-gray-100 rounded transition-colors">
                            <Eye className="w-4 h-4" />
                          </button>
                          <button className="p-1 text-gray-600 hover:bg-gray-100 rounded transition-colors">
                            <Download className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      
                      <h4 className="font-medium text-gray-900 mb-1 truncate" title={file.file_name}>
                        {file.file_name}
                      </h4>
                      <p className="text-sm text-gray-600 mb-2">{getFileTypeLabel()}</p>
                      <p className="text-xs text-gray-500">
                        {new Date(file.created_at).toLocaleDateString('ar-BH')}
                      </p>
                    </div>
                  );
                })}
              </div>

              {mockFiles.length === 0 && (
                <div className="text-center py-12">
                  <Upload className="mx-auto h-12 w-12 text-gray-400" />
                  <h3 className="mt-2 text-sm font-medium text-gray-900">لا توجد مرفقات</h3>
                  <p className="mt-1 text-sm text-gray-500">لم يتم رفع أي ملفات لهذا الطلب بعد</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
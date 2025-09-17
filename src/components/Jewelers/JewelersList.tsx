import React, { useState } from 'react';
import { 
  Star, 
  User, 
  Phone, 
  Mail, 
  Calendar, 
  Package, 
  CheckCircle, 
  Clock, 
  Search, 
  Filter, 
  Eye, 
  Edit, 
  Plus,
  Trash2,
  Award,
  TrendingUp,
  BarChart3
} from 'lucide-react';
import { User as UserType } from '../../types';
import { useAuth } from '../../hooks/useAuth';

interface JewelerStats {
  totalOrders: number;
  completedOrders: number;
  inProgressOrders: number;
  averageRating: number;
  totalEarnings: number;
  onTimeDelivery: number;
}

interface JewelerWithStats extends UserType {
  stats: JewelerStats;
  specialties: string[];
  joinDate: string;
  lastActive: string;
  status: 'active' | 'inactive' | 'busy';
}

// بيانات وهمية للصاغة
const mockJewelers: JewelerWithStats[] = [
  {
    id: '3',
    name: 'أحمد الصائغ الأول',
    email: 'ahmed.jeweler@aslan.com',
    role: 'jeweler',
    permissions: ['view_assigned_orders', 'update_order_status', 'add_notes'],
    language: 'ar',
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-20T10:30:00Z',
    stats: {
      totalOrders: 45,
      completedOrders: 38,
      inProgressOrders: 7,
      averageRating: 4.8,
      totalEarnings: 15600,
      onTimeDelivery: 92
    },
    specialties: ['خواتم ذهبية', 'نقوش إسلامية', 'تصاميم كلاسيكية'],
    joinDate: '2023-06-15',
    lastActive: '2024-01-20T14:30:00Z',
    status: 'active'
  },
  {
    id: '4',
    name: 'سارة الصائغة الثانية',
    email: 'sara.jeweler@aslan.com',
    role: 'jeweler',
    permissions: ['view_assigned_orders', 'update_order_status', 'add_notes'],
    language: 'ar',
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-18T16:20:00Z',
    stats: {
      totalOrders: 32,
      completedOrders: 28,
      inProgressOrders: 4,
      averageRating: 4.6,
      totalEarnings: 11200,
      onTimeDelivery: 88
    },
    specialties: ['أساور فضية', 'أحجار كريمة', 'تصاميم عصرية'],
    joinDate: '2023-09-20',
    lastActive: '2024-01-18T16:20:00Z',
    status: 'busy'
  },
  {
    id: '5',
    name: 'محمد الصائغ الثالث',
    email: 'mohammed.jeweler@aslan.com',
    role: 'jeweler',
    permissions: ['view_assigned_orders', 'update_order_status', 'add_notes'],
    language: 'tr',
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-15T09:45:00Z',
    stats: {
      totalOrders: 28,
      completedOrders: 25,
      inProgressOrders: 3,
      averageRating: 4.7,
      totalEarnings: 9800,
      onTimeDelivery: 90
    },
    specialties: ['عقود لؤلؤ', 'ساعات ذهبية', 'إصلاحات دقيقة'],
    joinDate: '2023-11-10',
    lastActive: '2024-01-15T09:45:00Z',
    status: 'active'
  },
  {
    id: '6',
    name: 'فاطمة الصائغة الرابعة',
    email: 'fatima.jeweler@aslan.com',
    role: 'jeweler',
    permissions: ['view_assigned_orders', 'update_order_status', 'add_notes'],
    language: 'ar',
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-10T11:15:00Z',
    stats: {
      totalOrders: 15,
      completedOrders: 12,
      inProgressOrders: 3,
      averageRating: 4.9,
      totalEarnings: 5400,
      onTimeDelivery: 95
    },
    specialties: ['أقراط ماسية', 'تصاميم نسائية', 'قطع فاخرة'],
    joinDate: '2024-01-01',
    lastActive: '2024-01-10T11:15:00Z',
    status: 'inactive'
  }
];

const statusConfig = {
  active: {
    label: 'نشط',
    color: 'bg-green-100 text-green-800',
    dot: 'bg-green-400'
  },
  busy: {
    label: 'مشغول',
    color: 'bg-yellow-100 text-yellow-800',
    dot: 'bg-yellow-400'
  },
  inactive: {
    label: 'غير نشط',
    color: 'bg-gray-100 text-gray-800',
    dot: 'bg-gray-400'
  }
};

export const JewelersList: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | keyof typeof statusConfig>('all');
  const [selectedJeweler, setSelectedJeweler] = useState<JewelerWithStats | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showStatsModal, setShowStatsModal] = useState(false);
  const { user } = useAuth();

  const canManageJewelers = user?.role === 'admin';

  const filteredJewelers = mockJewelers.filter(jeweler => {
    const matchesSearch = jeweler.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         jeweler.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         jeweler.specialties.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesStatus = statusFilter === 'all' || jeweler.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const getOverallStats = () => {
    return {
      totalJewelers: mockJewelers.length,
      activeJewelers: mockJewelers.filter(j => j.status === 'active').length,
      totalOrders: mockJewelers.reduce((sum, j) => sum + j.stats.totalOrders, 0),
      completedOrders: mockJewelers.reduce((sum, j) => sum + j.stats.completedOrders, 0),
      averageRating: mockJewelers.reduce((sum, j) => sum + j.stats.averageRating, 0) / mockJewelers.length,
      totalEarnings: mockJewelers.reduce((sum, j) => sum + j.stats.totalEarnings, 0)
    };
  };

  const overallStats = getOverallStats();

  const handleViewDetails = (jeweler: JewelerWithStats) => {
    setSelectedJeweler(jeweler);
    setShowDetailsModal(true);
  };

  const handleViewStats = (jeweler: JewelerWithStats) => {
    setSelectedJeweler(jeweler);
    setShowStatsModal(true);
  };

  const handleDeleteJeweler = (jewelerId: string) => {
    if (confirm('هل أنت متأكد من حذف هذا الصائغ؟')) {
      console.log('حذف الصائغ:', jewelerId);
      // هنا سيتم حذف الصائغ من قاعدة البيانات
    }
  };

  const getRatingStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <div className="space-y-6">
      {/* رأس الصفحة */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">إدارة الصاغة</h1>
          <p className="text-gray-600 mt-1">إدارة ومتابعة أداء الصاغة</p>
        </div>
        
        {canManageJewelers && (
          <button 
            onClick={() => setShowAddModal(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 space-x-reverse transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>إضافة صائغ</span>
          </button>
        )}
      </div>

      {/* إحصائيات عامة */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">إجمالي الصاغة</p>
              <p className="text-2xl font-bold text-gray-900">{overallStats.totalJewelers}</p>
            </div>
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <User className="w-5 h-5 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">صاغة نشطون</p>
              <p className="text-2xl font-bold text-green-600">{overallStats.activeJewelers}</p>
            </div>
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">إجمالي الطلبات</p>
              <p className="text-2xl font-bold text-purple-600">{overallStats.totalOrders}</p>
            </div>
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <Package className="w-5 h-5 text-purple-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">طلبات مكتملة</p>
              <p className="text-2xl font-bold text-orange-600">{overallStats.completedOrders}</p>
            </div>
            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
              <Award className="w-5 h-5 text-orange-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">متوسط التقييم</p>
              <p className="text-2xl font-bold text-yellow-600">{overallStats.averageRating.toFixed(1)}</p>
            </div>
            <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Star className="w-5 h-5 text-yellow-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">إجمالي الأرباح</p>
              <p className="text-2xl font-bold text-indigo-600">{overallStats.totalEarnings.toLocaleString()} د.ب</p>
            </div>
            <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-indigo-600" />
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
              placeholder="البحث في الصاغة..."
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
                <option value="active">نشط</option>
                <option value="busy">مشغول</option>
                <option value="inactive">غير نشط</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* بطاقات الصاغة */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredJewelers.map((jeweler) => {
          const statusInfo = statusConfig[jeweler.status];
          
          return (
            <div key={jeweler.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
              {/* رأس البطاقة */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3 space-x-reverse">
                  <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center">
                    <Star className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{jeweler.name}</h3>
                    <p className="text-sm text-gray-600">{jeweler.email}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2 space-x-reverse">
                  <div className={`w-3 h-3 rounded-full ${statusInfo.dot}`}></div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusInfo.color}`}>
                    {statusInfo.label}
                  </span>
                </div>
              </div>

              {/* التخصصات */}
              <div className="mb-4">
                <p className="text-sm text-gray-600 mb-2">التخصصات:</p>
                <div className="flex flex-wrap gap-1">
                  {jeweler.specialties.slice(0, 2).map((specialty, index) => (
                    <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                      {specialty}
                    </span>
                  ))}
                  {jeweler.specialties.length > 2 && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                      +{jeweler.specialties.length - 2}
                    </span>
                  )}
                </div>
              </div>

              {/* الإحصائيات */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="text-center">
                  <p className="text-2xl font-bold text-blue-600">{jeweler.stats.totalOrders}</p>
                  <p className="text-xs text-gray-600">إجمالي الطلبات</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-green-600">{jeweler.stats.completedOrders}</p>
                  <p className="text-xs text-gray-600">مكتملة</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center space-x-1 space-x-reverse">
                    {getRatingStars(jeweler.stats.averageRating)}
                  </div>
                  <p className="text-xs text-gray-600 mt-1">{jeweler.stats.averageRating.toFixed(1)} تقييم</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-purple-600">{jeweler.stats.onTimeDelivery}%</p>
                  <p className="text-xs text-gray-600">في الموعد</p>
                </div>
              </div>

              {/* معلومات إضافية */}
              <div className="text-xs text-gray-500 mb-4 space-y-1">
                <div className="flex items-center justify-between">
                  <span>تاريخ الانضمام:</span>
                  <span>{new Date(jeweler.joinDate).toLocaleDateString('ar-BH')}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>آخر نشاط:</span>
                  <span>{new Date(jeweler.lastActive).toLocaleDateString('ar-BH')}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>اللغة:</span>
                  <span>{jeweler.language === 'ar' ? 'العربية' : 'التركية'}</span>
                </div>
              </div>

              {/* الإجراءات */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <div className="flex items-center space-x-2 space-x-reverse">
                  <button
                    onClick={() => handleViewDetails(jeweler)}
                    title="عرض التفاصيل"
                    className="text-blue-600 hover:text-blue-900 p-2 rounded-lg hover:bg-blue-50 transition-colors"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleViewStats(jeweler)}
                    title="عرض الإحصائيات"
                    className="text-green-600 hover:text-green-900 p-2 rounded-lg hover:bg-green-50 transition-colors"
                  >
                    <BarChart3 className="w-4 h-4" />
                  </button>
                  {canManageJewelers && (
                    <>
                      <button
                        title="تعديل الصائغ"
                        className="text-gray-600 hover:text-gray-900 p-2 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteJeweler(jeweler.id)}
                        title="حذف الصائغ"
                        className="text-red-600 hover:text-red-900 p-2 rounded-lg hover:bg-red-50 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </>
                  )}
                </div>
                
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">
                    {jeweler.stats.totalEarnings.toLocaleString()} د.ب
                  </p>
                  <p className="text-xs text-gray-500">إجمالي الأرباح</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredJewelers.length === 0 && (
        <div className="text-center py-12">
          <Star className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">لا توجد صاغة</h3>
          <p className="mt-1 text-sm text-gray-500">
            {searchTerm || statusFilter !== 'all' 
              ? 'لا توجد صاغة تطابق معايير البحث'
              : 'لم يتم تسجيل أي صاغة بعد'
            }
          </p>
        </div>
      )}

      {/* نافذة تفاصيل الصائغ */}
      {showDetailsModal && selectedJeweler && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">تفاصيل الصائغ</h3>
                <button
                  onClick={() => setShowDetailsModal(false)}
                  className="text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-100"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-6">
                {/* المعلومات الأساسية */}
                <div className="flex items-center space-x-4 space-x-reverse">
                  <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center">
                    <Star className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-gray-900">{selectedJeweler.name}</h4>
                    <p className="text-gray-600">{selectedJeweler.email}</p>
                    <div className="flex items-center space-x-2 space-x-reverse mt-2">
                      <div className={`w-3 h-3 rounded-full ${statusConfig[selectedJeweler.status].dot}`}></div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusConfig[selectedJeweler.status].color}`}>
                        {statusConfig[selectedJeweler.status].label}
                      </span>
                    </div>
                  </div>
                </div>

                {/* التخصصات */}
                <div>
                  <h5 className="font-medium text-gray-900 mb-3">التخصصات</h5>
                  <div className="flex flex-wrap gap-2">
                    {selectedJeweler.specialties.map((specialty, index) => (
                      <span key={index} className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>

                {/* الإحصائيات التفصيلية */}
                <div>
                  <h5 className="font-medium text-gray-900 mb-3">الإحصائيات</h5>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div className="bg-blue-50 rounded-lg p-3 text-center">
                      <p className="text-2xl font-bold text-blue-600">{selectedJeweler.stats.totalOrders}</p>
                      <p className="text-sm text-blue-700">إجمالي الطلبات</p>
                    </div>
                    <div className="bg-green-50 rounded-lg p-3 text-center">
                      <p className="text-2xl font-bold text-green-600">{selectedJeweler.stats.completedOrders}</p>
                      <p className="text-sm text-green-700">طلبات مكتملة</p>
                    </div>
                    <div className="bg-yellow-50 rounded-lg p-3 text-center">
                      <p className="text-2xl font-bold text-yellow-600">{selectedJeweler.stats.inProgressOrders}</p>
                      <p className="text-sm text-yellow-700">قيد التنفيذ</p>
                    </div>
                    <div className="bg-purple-50 rounded-lg p-3 text-center">
                      <div className="flex items-center justify-center space-x-1 space-x-reverse mb-1">
                        {getRatingStars(selectedJeweler.stats.averageRating)}
                      </div>
                      <p className="text-sm text-purple-700">{selectedJeweler.stats.averageRating.toFixed(1)} تقييم</p>
                    </div>
                    <div className="bg-orange-50 rounded-lg p-3 text-center">
                      <p className="text-2xl font-bold text-orange-600">{selectedJeweler.stats.onTimeDelivery}%</p>
                      <p className="text-sm text-orange-700">التسليم في الموعد</p>
                    </div>
                    <div className="bg-indigo-50 rounded-lg p-3 text-center">
                      <p className="text-2xl font-bold text-indigo-600">{selectedJeweler.stats.totalEarnings.toLocaleString()}</p>
                      <p className="text-sm text-indigo-700">إجمالي الأرباح (د.ب)</p>
                    </div>
                  </div>
                </div>

                {/* معلومات إضافية */}
                <div>
                  <h5 className="font-medium text-gray-900 mb-3">معلومات إضافية</h5>
                  <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">تاريخ الانضمام:</span>
                      <span className="font-medium text-gray-900">
                        {new Date(selectedJeweler.joinDate).toLocaleDateString('ar-BH')}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">آخر نشاط:</span>
                      <span className="font-medium text-gray-900">
                        {new Date(selectedJeweler.lastActive).toLocaleDateString('ar-BH')}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">اللغة المفضلة:</span>
                      <span className="font-medium text-gray-900">
                        {selectedJeweler.language === 'ar' ? 'العربية' : 'التركية'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">الصلاحيات:</span>
                      <span className="font-medium text-gray-900">
                        {selectedJeweler.permissions.length} صلاحية
                      </span>
                    </div>
                  </div>
                </div>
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

      {/* نافذة إحصائيات الصائغ */}
      {showStatsModal && selectedJeweler && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">
                  إحصائيات مفصلة - {selectedJeweler.name}
                </h3>
                <button
                  onClick={() => setShowStatsModal(false)}
                  className="text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-100"
                >
                  ✕
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-4 text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-100">إجمالي الطلبات</p>
                      <p className="text-3xl font-bold">{selectedJeweler.stats.totalOrders}</p>
                    </div>
                    <Package className="w-8 h-8 text-blue-200" />
                  </div>
                </div>
                
                <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg p-4 text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-green-100">طلبات مكتملة</p>
                      <p className="text-3xl font-bold">{selectedJeweler.stats.completedOrders}</p>
                    </div>
                    <CheckCircle className="w-8 h-8 text-green-200" />
                  </div>
                </div>
                
                <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-lg p-4 text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-yellow-100">متوسط التقييم</p>
                      <p className="text-3xl font-bold">{selectedJeweler.stats.averageRating.toFixed(1)}</p>
                    </div>
                    <Star className="w-8 h-8 text-yellow-200" />
                  </div>
                </div>
                
                <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg p-4 text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-purple-100">التسليم في الموعد</p>
                      <p className="text-3xl font-bold">{selectedJeweler.stats.onTimeDelivery}%</p>
                    </div>
                    <Clock className="w-8 h-8 text-purple-200" />
                  </div>
                </div>
              </div>

              {/* رسوم بيانية وهمية */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-gray-50 rounded-lg p-6">
                  <h4 className="font-medium text-gray-900 mb-4">الأداء الشهري</h4>
                  <div className="h-48 flex items-end justify-between space-x-2 space-x-reverse">
                    {[8, 12, 6, 15, 10, 18, 14].map((height, index) => (
                      <div key={index} className="bg-blue-500 rounded-t flex-1 flex items-end justify-center pb-2" style={{ height: `${height * 8}px` }}>
                        <span className="text-white text-xs font-medium">{height}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between mt-2 text-xs text-gray-600">
                    <span>يناير</span>
                    <span>فبراير</span>
                    <span>مارس</span>
                    <span>أبريل</span>
                    <span>مايو</span>
                    <span>يونيو</span>
                    <span>يوليو</span>
                  </div>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-6">
                  <h4 className="font-medium text-gray-900 mb-4">توزيع أنواع الطلبات</h4>
                  <div className="space-y-3">
                    {[
                      { type: 'خواتم ذهبية', percentage: 40, color: 'bg-yellow-500' },
                      { type: 'أساور فضية', percentage: 25, color: 'bg-gray-400' },
                      { type: 'عقود لؤلؤ', percentage: 20, color: 'bg-blue-500' },
                      { type: 'أقراط ماسية', percentage: 15, color: 'bg-purple-500' }
                    ].map((item, index) => (
                      <div key={index} className="flex items-center space-x-3 space-x-reverse">
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-sm text-gray-700">{item.type}</span>
                            <span className="text-sm font-medium text-gray-900">{item.percentage}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className={`h-2 rounded-full ${item.color}`} style={{ width: `${item.percentage}%` }}></div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-6 border-t border-gray-200 mt-6">
                <button
                  onClick={() => setShowStatsModal(false)}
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
import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  DollarSign, 
  Calendar, 
  Download, 
  Filter,
  FileText,
  PieChart,
  Users,
  ShoppingBag,
  Clock,
  CheckCircle,
  AlertTriangle,
  Eye,
  RefreshCw
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

// بيانات وهمية للتقارير
const mockReportsData = {
  summary: {
    totalOrders: 156,
    completedOrders: 116,
    inProgressOrders: 28,
    newOrders: 12,
    totalRevenue: 425000,
    totalCosts: 290000,
    totalProfit: 135000,
    profitMargin: 31.8,
    avgOrderValue: 2724,
    totalClients: 89,
    activeClients: 67,
    newClientsThisMonth: 12
  },
  monthlyData: [
    { month: 'يناير', orders: 45, revenue: 125000, profit: 38000, costs: 87000 },
    { month: 'فبراير', orders: 52, revenue: 142000, profit: 42000, costs: 100000 },
    { month: 'مارس', orders: 38, revenue: 98000, profit: 28000, costs: 70000 },
    { month: 'أبريل', orders: 21, revenue: 60000, profit: 27000, costs: 33000 }
  ],
  topClients: [
    { name: 'فاطمة أحمد محمد', orders: 8, totalSpent: 24500 },
    { name: 'محمد علي السعد', orders: 6, totalSpent: 18200 },
    { name: 'سارة محمود الخالد', orders: 5, totalSpent: 16800 },
    { name: 'أحمد خالد الرشيد', orders: 4, totalSpent: 12300 },
    { name: 'نورا عبدالله القحطاني', orders: 3, totalSpent: 9800 }
  ],
  productTypes: [
    { type: 'خواتم ذهبية', count: 45, percentage: 28.8 },
    { type: 'أساور فضية', count: 32, percentage: 20.5 },
    { type: 'عقود لؤلؤ', count: 28, percentage: 17.9 },
    { type: 'ساعات ذهبية', count: 25, percentage: 16.0 },
    { type: 'أقراط ماسية', count: 26, percentage: 16.7 }
  ]
};

export const ReportsList: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('thisMonth');
  const [selectedReport, setSelectedReport] = useState('overview');
  const [isLoading, setIsLoading] = useState(false);
  const { user } = useAuth();

  const handleRefreshData = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 1500);
  };

  const handleExportReport = (format: 'pdf' | 'excel') => {
    console.log(`تصدير التقرير بصيغة ${format}`);
  };

  const { summary, monthlyData, topClients, productTypes } = mockReportsData;

  return (
    <div className="space-y-6">
      {/* رأس الصفحة */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">التقارير والإحصائيات</h1>
          <p className="text-gray-600 mt-1">تقارير شاملة عن الأداء والربحية</p>
        </div>
        
        <div className="flex items-center space-x-3 space-x-reverse">
          <button
            onClick={handleRefreshData}
            disabled={isLoading}
            className="flex items-center space-x-2 space-x-reverse px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            <span>تحديث البيانات</span>
          </button>
          
          <div className="flex items-center space-x-2 space-x-reverse">
            <button
              onClick={() => handleExportReport('excel')}
              className="flex items-center space-x-2 space-x-reverse px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Excel</span>
            </button>
            <button
              onClick={() => handleExportReport('pdf')}
              className="flex items-center space-x-2 space-x-reverse px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>PDF</span>
            </button>
          </div>
        </div>
      </div>

      {/* فلاتر التقارير */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 md:space-x-4 md:space-x-reverse">
          
          {/* نوع التقرير */}
          <div className="flex items-center space-x-4 space-x-reverse">
            <div className="flex items-center space-x-2 space-x-reverse">
              <BarChart3 className="w-4 h-4 text-gray-500" />
              <select
                value={selectedReport}
                onChange={(e) => setSelectedReport(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="overview">نظرة عامة</option>
                <option value="financial">التقرير المالي</option>
                <option value="orders">تقرير الطلبات</option>
                <option value="clients">تقرير العملاء</option>
                <option value="products">تقرير المنتجات</option>
              </select>
            </div>

            {/* الفترة الزمنية */}
            <div className="flex items-center space-x-2 space-x-reverse">
              <Calendar className="w-4 h-4 text-gray-500" />
              <select
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="today">اليوم</option>
                <option value="thisWeek">هذا الأسبوع</option>
                <option value="thisMonth">هذا الشهر</option>
                <option value="lastMonth">الشهر الماضي</option>
                <option value="thisQuarter">هذا الربع</option>
                <option value="thisYear">هذا العام</option>
                <option value="custom">فترة مخصصة</option>
              </select>
            </div>
          </div>

          {/* معلومات آخر تحديث */}
          <div className="text-sm text-gray-500">
            آخر تحديث: {new Date().toLocaleString('ar-EG')}
          </div>
        </div>
      </div>

      {/* الإحصائيات الرئيسية */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">إجمالي الطلبات</p>
              <p className="text-2xl font-bold text-gray-900">{summary.totalOrders}</p>
              <div className="flex items-center mt-2">
                <TrendingUp className="w-4 h-4 text-green-500 ml-1" />
                <span className="text-sm text-green-600">+12% من الشهر الماضي</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <ShoppingBag className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">إجمالي الإيرادات</p>
              <p className="text-2xl font-bold text-gray-900">{summary.totalRevenue.toLocaleString()} د.ب</p>
              <div className="flex items-center mt-2">
                <TrendingUp className="w-4 h-4 text-green-500 ml-1" />
                <span className="text-sm text-green-600">+8.5% من الشهر الماضي</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">صافي الربح</p>
              <p className="text-2xl font-bold text-gray-900">{summary.totalProfit.toLocaleString()} د.ب</p>
              <div className="flex items-center mt-2">
                <span className="text-sm text-gray-600">هامش الربح: {summary.profitMargin}%</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">متوسط قيمة الطلب</p>
              <p className="text-2xl font-bold text-gray-900">{summary.avgOrderValue.toLocaleString()} د.ب</p>
              <div className="flex items-center mt-2">
                <TrendingUp className="w-4 h-4 text-purple-500 ml-1" />
                <span className="text-sm text-purple-600">+5.2% من الشهر الماضي</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* الأداء الشهري */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">الأداء الشهري</h3>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
              عرض التفاصيل
            </button>
          </div>

          <div className="space-y-4">
            {monthlyData.map((month, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <h4 className="font-medium text-gray-900">{month.month}</h4>
                  <p className="text-sm text-gray-600">{month.orders} طلب</p>
                </div>
                <div className="text-left">
                  <p className="font-semibold text-gray-900">{month.revenue.toLocaleString()} د.ب</p>
                  <p className="text-sm text-green-600">ربح: {month.profit.toLocaleString()} د.ب</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* أفضل العملاء */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">أفضل العملاء</h3>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
              عرض الكل
            </button>
          </div>

          <div className="space-y-4">
            {topClients.map((client, index) => (
              <div key={index} className="flex items-center justify-between p-4 border border-gray-100 rounded-lg hover:bg-gray-50">
                <div className="flex items-center space-x-3 space-x-reverse">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium text-white">
                      {client.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">{client.name}</h4>
                    <p className="text-sm text-gray-600">{client.orders} طلبات</p>
                  </div>
                </div>
                <div className="text-left">
                  <p className="font-semibold text-gray-900">{client.totalSpent.toLocaleString()} د.ب</p>
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gold-100 text-gold-800">
                    #{index + 1}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* تحليل المنتجات */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">تحليل المنتجات</h3>
          <div className="flex items-center space-x-2 space-x-reverse">
            <button className="text-gray-600 hover:text-gray-800 p-2 rounded-md hover:bg-gray-100">
              <PieChart className="w-4 h-4" />
            </button>
            <button className="text-gray-600 hover:text-gray-800 p-2 rounded-md hover:bg-gray-100">
              <BarChart3 className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {productTypes.map((product, index) => (
            <div key={index} className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
              <div className="text-center">
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-medium text-gray-900 mb-1">{product.type}</h4>
                <p className="text-2xl font-bold text-gray-900 mb-1">{product.count}</p>
                <p className="text-sm text-gray-600">{product.percentage}%</p>
                
                {/* شريط التقدم */}
                <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
                  <div 
                    className="bg-gradient-to-r from-yellow-400 to-yellow-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${product.percentage}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* تقرير حالة الطلبات */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">حالة الطلبات</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-3">
              <Clock className="w-6 h-6 text-white" />
            </div>
            <h4 className="font-semibold text-blue-900">طلبات جديدة</h4>
            <p className="text-2xl font-bold text-blue-900 mt-1">{summary.newOrders}</p>
            <p className="text-sm text-blue-700">تحتاج متابعة</p>
          </div>

          <div className="text-center p-4 bg-yellow-50 rounded-lg">
            <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-3">
              <AlertTriangle className="w-6 h-6 text-white" />
            </div>
            <h4 className="font-semibold text-yellow-900">قيد التنفيذ</h4>
            <p className="text-2xl font-bold text-yellow-900 mt-1">{summary.inProgressOrders}</p>
            <p className="text-sm text-yellow-700">مع الصاغة</p>
          </div>

          <div className="text-center p-4 bg-green-50 rounded-lg">
            <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-3">
              <CheckCircle className="w-6 h-6 text-white" />
            </div>
            <h4 className="font-semibold text-green-900">مكتملة</h4>
            <p className="text-2xl font-bold text-green-900 mt-1">{summary.completedOrders}</p>
            <p className="text-sm text-green-700">تم التسليم</p>
          </div>

          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-3">
              <Users className="w-6 h-6 text-white" />
            </div>
            <h4 className="font-semibold text-purple-900">العملاء النشطون</h4>
            <p className="text-2xl font-bold text-purple-900 mt-1">{summary.activeClients}</p>
            <p className="text-sm text-purple-700">من أصل {summary.totalClients}</p>
          </div>
        </div>
      </div>

      {/* ملاحظات مهمة */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-6">
        <div className="flex items-start space-x-3 space-x-reverse">
          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
            <AlertTriangle className="w-4 h-4 text-white" />
          </div>
          <div>
            <h4 className="font-semibold text-blue-900 mb-2">ملاحظات مهمة</h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• جميع البيانات المالية والربحية مخفية عن الصاغة والعملاء</li>
              <li>• التقارير تُحدث تلقائياً كل ساعة</li>
              <li>• يمكن تصدير التقارير بصيغة PDF أو Excel</li>
              <li>• البيانات المعروضة تشمل الفترة المحددة فقط</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
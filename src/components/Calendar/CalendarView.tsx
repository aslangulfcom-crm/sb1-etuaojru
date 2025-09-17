import React, { useState } from 'react';
import { 
  Calendar as CalendarIcon, 
  ChevronLeft, 
  ChevronRight, 
  Plus, 
  Eye, 
  Clock, 
  MapPin,
  User,
  Package,
  Filter,
  Download,
  RefreshCw
} from 'lucide-react';
import { OrderStatusBadge } from '../Orders/OrderStatusBadge';

interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  type: 'delivery' | 'appointment' | 'reminder';
  orderId?: string;
  clientName?: string;
  description?: string;
  status?: string;
}

// بيانات وهمية للأحداث
const mockEvents: CalendarEvent[] = [
  {
    id: '1',
    title: 'تسليم خاتم ذهب - فاطمة أحمد',
    date: '2024-02-15',
    time: '14:00',
    type: 'delivery',
    orderId: 'ORD-2024-001',
    clientName: 'فاطمة أحمد محمد',
    description: 'تسليم خاتم ذهب عيار 21',
    status: 'ready_for_shipping'
  },
  {
    id: '2',
    title: 'موعد استشارة - محمد علي',
    date: '2024-02-16',
    time: '10:30',
    type: 'appointment',
    clientName: 'محمد علي السعد',
    description: 'استشارة حول تصميم سوار فضة'
  },
  {
    id: '3',
    title: 'تذكير: متابعة طلب سارة',
    date: '2024-02-17',
    time: '09:00',
    type: 'reminder',
    orderId: 'ORD-2024-003',
    clientName: 'سارة محمود الخالد',
    description: 'متابعة تقدم العمل في عقد اللؤلؤ'
  },
  {
    id: '4',
    title: 'تسليم ساعة ذهبية - أحمد خالد',
    date: '2024-02-18',
    time: '16:00',
    type: 'delivery',
    orderId: 'ORD-2024-004',
    clientName: 'أحمد خالد الرشيد',
    description: 'تسليم ساعة ذهبية كلاسيكية',
    status: 'ready_for_shipping'
  },
  {
    id: '5',
    title: 'موعد قياس - نورا عبدالله',
    date: '2024-02-19',
    time: '11:00',
    type: 'appointment',
    clientName: 'نورا عبدالله القحطاني',
    description: 'قياس مقاس الخاتم الجديد'
  }
];

const monthNames = [
  'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
  'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
];

const dayNames = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];

export const CalendarView: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState<'month' | 'week' | 'day'>('month');
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
  const [showEventModal, setShowEventModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [filterType, setFilterType] = useState<'all' | 'delivery' | 'appointment' | 'reminder'>('all');

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    
    // أيام الشهر السابق
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
      const prevDate = new Date(year, month, -i);
      days.push({
        date: prevDate,
        isCurrentMonth: false,
        events: []
      });
    }

    // أيام الشهر الحالي
    for (let day = 1; day <= daysInMonth; day++) {
      const currentDay = new Date(year, month, day);
      const dayEvents = mockEvents.filter(event => {
        const eventDate = new Date(event.date);
        return eventDate.toDateString() === currentDay.toDateString() &&
               (filterType === 'all' || event.type === filterType);
      });

      days.push({
        date: currentDay,
        isCurrentMonth: true,
        events: dayEvents
      });
    }

    // أيام الشهر التالي لإكمال الشبكة
    const remainingDays = 42 - days.length;
    for (let day = 1; day <= remainingDays; day++) {
      const nextDate = new Date(year, month + 1, day);
      days.push({
        date: nextDate,
        isCurrentMonth: false,
        events: []
      });
    }

    return days;
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      if (direction === 'prev') {
        newDate.setMonth(prev.getMonth() - 1);
      } else {
        newDate.setMonth(prev.getMonth() + 1);
      }
      return newDate;
    });
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case 'delivery':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'appointment':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'reminder':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getEventTypeIcon = (type: string) => {
    switch (type) {
      case 'delivery':
        return <Package className="w-3 h-3" />;
      case 'appointment':
        return <User className="w-3 h-3" />;
      case 'reminder':
        return <Clock className="w-3 h-3" />;
      default:
        return <CalendarIcon className="w-3 h-3" />;
    }
  };

  const days = getDaysInMonth(currentDate);
  const today = new Date();

  return (
    <div className="space-y-6">
      {/* رأس الصفحة */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">التقويم</h1>
          <p className="text-gray-600 mt-1">مواعيد التسليم والمواعيد المهمة</p>
        </div>
        
        <div className="flex items-center space-x-3 space-x-reverse">
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center space-x-2 space-x-reverse px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>إضافة موعد</span>
          </button>
        </div>
      </div>

      {/* شريط التحكم */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          
          {/* التنقل في التاريخ */}
          <div className="flex items-center space-x-4 space-x-reverse">
            <div className="flex items-center space-x-2 space-x-reverse">
              <button
                onClick={() => navigateMonth('prev')}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              
              <h2 className="text-lg font-semibold text-gray-900 min-w-[120px] text-center">
                {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
              </h2>
              
              <button
                onClick={() => navigateMonth('next')}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>
            
            <button
              onClick={goToToday}
              className="px-3 py-1 text-sm bg-blue-100 text-blue-700 hover:bg-blue-200 rounded-md transition-colors"
            >
              اليوم
            </button>
          </div>

          {/* أدوات التحكم */}
          <div className="flex items-center space-x-4 space-x-reverse">
            
            {/* فلتر نوع الحدث */}
            <div className="flex items-center space-x-2 space-x-reverse">
              <Filter className="w-4 h-4 text-gray-500" />
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value as any)}
                className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">جميع الأحداث</option>
                <option value="delivery">مواعيد التسليم</option>
                <option value="appointment">المواعيد</option>
                <option value="reminder">التذكيرات</option>
              </select>
            </div>

            {/* أزرار إضافية */}
            <div className="flex items-center space-x-2 space-x-reverse">
              <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors" title="تحديث">
                <RefreshCw className="w-4 h-4" />
              </button>
              <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors" title="تصدير">
                <Download className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* إحصائيات سريعة */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">مواعيد اليوم</p>
              <p className="text-2xl font-bold text-blue-600">
                {mockEvents.filter(e => e.date === today.toISOString().split('T')[0]).length}
              </p>
            </div>
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <CalendarIcon className="w-5 h-5 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">مواعيد التسليم</p>
              <p className="text-2xl font-bold text-green-600">
                {mockEvents.filter(e => e.type === 'delivery').length}
              </p>
            </div>
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <Package className="w-5 h-5 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">المواعيد</p>
              <p className="text-2xl font-bold text-purple-600">
                {mockEvents.filter(e => e.type === 'appointment').length}
              </p>
            </div>
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <User className="w-5 h-5 text-purple-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">التذكيرات</p>
              <p className="text-2xl font-bold text-yellow-600">
                {mockEvents.filter(e => e.type === 'reminder').length}
              </p>
            </div>
            <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Clock className="w-5 h-5 text-yellow-600" />
            </div>
          </div>
        </div>
      </div>

      {/* التقويم */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        {/* رأس أيام الأسبوع */}
        <div className="grid grid-cols-7 bg-gray-50 border-b border-gray-200">
          {dayNames.map((day) => (
            <div key={day} className="p-3 text-center text-sm font-medium text-gray-700">
              {day}
            </div>
          ))}
        </div>

        {/* أيام الشهر */}
        <div className="grid grid-cols-7">
          {days.map((day, index) => {
            const isToday = day.date.toDateString() === today.toDateString();
            const hasEvents = day.events.length > 0;
            
            return (
              <div
                key={index}
                className={`min-h-[120px] p-2 border-b border-l border-gray-200 ${
                  !day.isCurrentMonth ? 'bg-gray-50' : 'bg-white'
                } hover:bg-gray-50 transition-colors`}
              >
                <div className={`text-sm font-medium mb-2 ${
                  !day.isCurrentMonth ? 'text-gray-400' : 
                  isToday ? 'text-blue-600' : 'text-gray-900'
                }`}>
                  <span className={`${
                    isToday ? 'bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center' : ''
                  }`}>
                    {day.date.getDate()}
                  </span>
                </div>
                
                {/* الأحداث */}
                <div className="space-y-1">
                  {day.events.slice(0, 3).map((event) => (
                    <button
                      key={event.id}
                      onClick={() => {
                        setSelectedEvent(event);
                        setShowEventModal(true);
                      }}
                      className={`w-full text-right p-1 rounded text-xs border ${getEventTypeColor(event.type)} hover:shadow-sm transition-all`}
                    >
                      <div className="flex items-center space-x-1 space-x-reverse">
                        {getEventTypeIcon(event.type)}
                        <span className="truncate">{event.title}</span>
                      </div>
                      <div className="text-xs opacity-75 mt-1">
                        {event.time}
                      </div>
                    </button>
                  ))}
                  
                  {day.events.length > 3 && (
                    <div className="text-xs text-gray-500 text-center">
                      +{day.events.length - 3} أخرى
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* نافذة تفاصيل الحدث */}
      {showEventModal && selectedEvent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">تفاصيل الحدث</h3>
                <button
                  onClick={() => setShowEventModal(false)}
                  className="text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-100"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">{selectedEvent.title}</h4>
                  <div className={`inline-flex items-center space-x-1 space-x-reverse px-2 py-1 rounded-full text-xs font-medium ${getEventTypeColor(selectedEvent.type)}`}>
                    {getEventTypeIcon(selectedEvent.type)}
                    <span>
                      {selectedEvent.type === 'delivery' ? 'موعد تسليم' :
                       selectedEvent.type === 'appointment' ? 'موعد' : 'تذكير'}
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <CalendarIcon className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-700">
                      {new Date(selectedEvent.date).toLocaleDateString('ar-BH')}
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-700">{selectedEvent.time}</span>
                  </div>

                  {selectedEvent.clientName && (
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <User className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-700">{selectedEvent.clientName}</span>
                    </div>
                  )}

                  {selectedEvent.orderId && (
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <Package className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-700">{selectedEvent.orderId}</span>
                    </div>
                  )}
                </div>

                {selectedEvent.description && (
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-sm text-gray-700">{selectedEvent.description}</p>
                  </div>
                )}

                {selectedEvent.status && (
                  <div>
                    <p className="text-sm text-gray-600 mb-2">حالة الطلب:</p>
                    <OrderStatusBadge status={selectedEvent.status as any} />
                  </div>
                )}
              </div>

              <div className="flex items-center justify-end space-x-3 space-x-reverse pt-6 border-t border-gray-200 mt-6">
                <button
                  onClick={() => setShowEventModal(false)}
                  className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
                >
                  إغلاق
                </button>
                {selectedEvent.orderId && (
                  <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors flex items-center space-x-2 space-x-reverse">
                    <Eye className="w-4 h-4" />
                    <span>عرض الطلب</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* نافذة إضافة موعد جديد */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">إضافة موعد جديد</h3>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-100"
                >
                  ✕
                </button>
              </div>

              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
                    عنوان الحدث
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-right"
                    placeholder="أدخل عنوان الحدث"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
                    نوع الحدث
                  </label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-right">
                    <option value="delivery">موعد تسليم</option>
                    <option value="appointment">موعد</option>
                    <option value="reminder">تذكير</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
                      التاريخ
                    </label>
                    <input
                      type="date"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-right"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
                      الوقت
                    </label>
                    <input
                      type="time"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-right"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
                    الوصف
                  </label>
                  <textarea
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-right"
                    placeholder="وصف الحدث أو ملاحظات إضافية"
                  />
                </div>

                <div className="flex items-center justify-end space-x-3 space-x-reverse pt-4">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
                  >
                    إلغاء
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors"
                  >
                    إضافة الموعد
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
import React, { useState } from 'react';
import { Search, Filter, Eye, Edit, Plus, Phone, Mail, MapPin, FileText, Trash2, Download } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { Client } from '../../types';

const mockClients: Client[] = [
  {
    id: '1',
    name: 'فاطمة أحمد محمد',
    phone: '+966501234567',
    email: 'fatima.ahmed@email.com',
    address: 'الرياض، حي النخيل، شارع الملك فهد',
    notes: 'عميلة مميزة، تفضل الذهب عيار 21',
    created_at: '2024-01-15T10:30:00Z'
  },
  {
    id: '2',
    name: 'محمد علي السعد',
    phone: '+966507654321',
    email: 'mohammed.ali@email.com',
    address: 'جدة، حي الحمراء، طريق الأمير سلطان',
    notes: 'يطلب دائماً تصاميم كلاسيكية',
    created_at: '2024-01-10T14:20:00Z'
  },
  {
    id: '3',
    name: 'سارة محمود الخالد',
    phone: '+966509876543',
    email: 'sara.mahmoud@email.com',
    address: 'الدمام، حي الشاطئ، شارع الخليج',
    notes: 'تحب المجوهرات المرصعة بالأحجار الكريمة',
    created_at: '2024-01-08T09:15:00Z'
  },
  {
    id: '4',
    name: 'أحمد خالد الرشيد',
    phone: '+966512345678',
    email: 'ahmed.khalid@email.com',
    address: 'مكة المكرمة، حي العزيزية، شارع إبراهيم الخليل',
    created_at: '2024-01-05T16:45:00Z'
  },
  {
    id: '5',
    name: 'نورا عبدالله القحطاني',
    phone: '+966515678901',
    email: 'nora.abdullah@email.com',
    address: 'المدينة المنورة، حي قباء، طريق قباء',
    notes: 'تفضل الفضة والتصاميم العصرية',
    created_at: '2024-01-03T11:30:00Z'
  }
];

export const ClientsList: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const { user } = useAuth();

  const canManageClients = user?.role === 'admin' || user?.role === 'employee';

  const filteredClients = mockClients.filter(client => 
    client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.phone.includes(searchTerm) ||
    client.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.address?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleViewDetails = (client: Client) => {
    setSelectedClient(client);
    setShowDetailsModal(true);
  };

  const handleEditClient = (client: Client) => {
    setSelectedClient(client);
    setShowAddModal(true);
  };

  const handleDeleteClient = (clientId: string) => {
    if (confirm('هل أنت متأكد من حذف هذا العميل؟')) {
      console.log('حذف العميل:', clientId);
      // هنا سيتم حذف العميل من قاعدة البيانات
    }
  };

  return (
    <div className="space-y-6">
      {/* رأس الصفحة */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">العملاء</h1>
          <p className="text-gray-600 mt-1">إدارة بيانات العملاء ومعلومات الاتصال</p>
        </div>
        
        {canManageClients && (
          <button 
            onClick={() => {
              setSelectedClient(null);
              setShowAddModal(true);
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 space-x-reverse transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>عميل جديد</span>
          </button>
        )}
      </div>

      {/* إحصائيات سريعة */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">إجمالي العملاء</p>
              <p className="text-2xl font-bold text-gray-900">{mockClients.length}</p>
            </div>
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">عملاء جدد هذا الشهر</p>
              <p className="text-2xl font-bold text-green-600">12</p>
            </div>
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <Plus className="w-5 h-5 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">عملاء نشطون</p>
              <p className="text-2xl font-bold text-yellow-600">28</p>
            </div>
            <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Eye className="w-5 h-5 text-yellow-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">متوسط الطلبات</p>
              <p className="text-2xl font-bold text-purple-600">3.2</p>
            </div>
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-purple-600" />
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
              placeholder="البحث في العملاء..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-3 pr-10 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-right"
            />
          </div>

          {/* أدوات إضافية */}
          <div className="flex items-center space-x-2 space-x-reverse">
            <button className="text-gray-600 hover:text-gray-800 p-2 rounded-md hover:bg-gray-100" title="تصدير البيانات">
              <Download className="w-4 h-4" />
            </button>
            <button className="text-gray-600 hover:text-gray-800 p-2 rounded-md hover:bg-gray-100" title="فلترة متقدمة">
              <Filter className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* جدول العملاء */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  العميل
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  معلومات الاتصال
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  العنوان
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  الملاحظات
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  تاريخ التسجيل
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  الإجراءات
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredClients.map((client) => (
                <tr key={client.id} className="hover:bg-gray-50">
                  
                  {/* العميل */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-3 space-x-reverse">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-white">
                          {client.name.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">{client.name}</div>
                        <div className="text-sm text-gray-500">عميل #{client.id}</div>
                      </div>
                    </div>
                  </td>

                  {/* معلومات الاتصال */}
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2 space-x-reverse text-sm text-gray-900">
                        <Phone className="w-4 h-4 text-gray-400" />
                        <span>{client.phone}</span>
                      </div>
                      {client.email && (
                        <div className="flex items-center space-x-2 space-x-reverse text-sm text-gray-600">
                          <Mail className="w-4 h-4 text-gray-400" />
                          <span>{client.email}</span>
                        </div>
                      )}
                    </div>
                  </td>

                  {/* العنوان */}
                  <td className="px-6 py-4">
                    {client.address ? (
                      <div className="flex items-start space-x-2 space-x-reverse text-sm text-gray-900">
                        <MapPin className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                        <span className="max-w-xs truncate" title={client.address}>
                          {client.address}
                        </span>
                      </div>
                    ) : (
                      <span className="text-sm text-gray-400">غير محدد</span>
                    )}
                  </td>

                  {/* الملاحظات */}
                  <td className="px-6 py-4">
                    {client.notes ? (
                      <span className="text-sm text-gray-600 max-w-xs truncate block" title={client.notes}>
                        {client.notes}
                      </span>
                    ) : (
                      <span className="text-sm text-gray-400">لا توجد ملاحظات</span>
                    )}
                  </td>

                  {/* تاريخ التسجيل */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {new Date(client.created_at).toLocaleDateString('ar-EG')}
                    </div>
                    <div className="text-sm text-gray-500">
                      {new Date(client.created_at).toLocaleTimeString('ar-EG', { 
                        hour: '2-digit', 
                        minute: '2-digit' 
                      })}
                    </div>
                  </td>

                  {/* الإجراءات */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <button
                        onClick={() => handleViewDetails(client)}
                        title="عرض التفاصيل"
                        className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      {canManageClients && (
                        <>
                          <button
                            onClick={() => handleEditClient(client)}
                            title="تعديل العميل"
                            className="text-gray-600 hover:text-gray-900 p-1 rounded hover:bg-gray-50"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteClient(client.id)}
                            title="حذف العميل"
                            className="text-red-600 hover:text-red-900 p-1 rounded hover:bg-red-50"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredClients.length === 0 && (
          <div className="text-center py-12">
            <FileText className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">لا توجد عملاء</h3>
            <p className="mt-1 text-sm text-gray-500">
              {searchTerm 
                ? 'لا توجد عملاء تطابق معايير البحث'
                : 'لم يتم تسجيل أي عملاء بعد'
              }
            </p>
          </div>
        )}
      </div>

      {/* نافذة إضافة/تعديل عميل */}
      {showAddModal && (
        <ClientFormModal
          client={selectedClient}
          onClose={() => {
            setShowAddModal(false);
            setSelectedClient(null);
          }}
          onSave={(clientData) => {
            console.log('حفظ بيانات العميل:', clientData);
            setShowAddModal(false);
            setSelectedClient(null);
          }}
        />
      )}

      {/* نافذة تفاصيل العميل */}
      {showDetailsModal && selectedClient && (
        <ClientDetailsModal
          client={selectedClient}
          onClose={() => {
            setShowDetailsModal(false);
            setSelectedClient(null);
          }}
        />
      )}
    </div>
  );
};

// نافذة نموذج إضافة/تعديل العميل
interface ClientFormModalProps {
  client: Client | null;
  onClose: () => void;
  onSave: (client: Partial<Client>) => void;
}

const ClientFormModal: React.FC<ClientFormModalProps> = ({ client, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: client?.name || '',
    phone: client?.phone || '',
    email: client?.email || '',
    address: client?.address || '',
    notes: client?.notes || ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">
              {client ? 'تعديل بيانات العميل' : 'إضافة عميل جديد'}
            </h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-100"
            >
              ✕
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
                اسم العميل *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-right"
                placeholder="أدخل اسم العميل"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
                رقم الهاتف *
              </label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-right"
                placeholder="+966xxxxxxxxx"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
                البريد الإلكتروني
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-right"
                placeholder="example@email.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
                العنوان
              </label>
              <textarea
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-right"
                placeholder="أدخل عنوان العميل"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
                ملاحظات
              </label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-right"
                placeholder="ملاحظات حول العميل أو تفضيلاته"
              />
            </div>

            <div className="flex items-center justify-end space-x-3 space-x-reverse pt-4">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
              >
                إلغاء
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors"
              >
                {client ? 'تحديث' : 'إضافة'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

// نافذة تفاصيل العميل
interface ClientDetailsModalProps {
  client: Client;
  onClose: () => void;
}

const ClientDetailsModal: React.FC<ClientDetailsModalProps> = ({ client, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">تفاصيل العميل</h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-100"
            >
              ✕
            </button>
          </div>

          <div className="space-y-6">
            {/* معلومات أساسية */}
            <div className="flex items-center space-x-4 space-x-reverse">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                <span className="text-xl font-bold text-white">
                  {client.name.charAt(0)}
                </span>
              </div>
              <div>
                <h4 className="text-xl font-semibold text-gray-900">{client.name}</h4>
                <p className="text-gray-500">عميل #{client.id}</p>
              </div>
            </div>

            {/* معلومات الاتصال */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3 space-x-reverse">
                <Phone className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500">رقم الهاتف</p>
                  <p className="text-gray-900">{client.phone}</p>
                </div>
              </div>

              {client.email && (
                <div className="flex items-center space-x-3 space-x-reverse">
                  <Mail className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-500">البريد الإلكتروني</p>
                    <p className="text-gray-900">{client.email}</p>
                  </div>
                </div>
              )}

              {client.address && (
                <div className="flex items-start space-x-3 space-x-reverse">
                  <MapPin className="w-5 h-5 text-gray-400 mt-1" />
                  <div>
                    <p className="text-sm text-gray-500">العنوان</p>
                    <p className="text-gray-900">{client.address}</p>
                  </div>
                </div>
              )}
            </div>

            {/* الملاحظات */}
            {client.notes && (
              <div>
                <p className="text-sm text-gray-500 mb-2">الملاحظات</p>
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-gray-900">{client.notes}</p>
                </div>
              </div>
            )}

            {/* معلومات إضافية */}
            <div className="border-t pt-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-500">تاريخ التسجيل</p>
                  <p className="text-gray-900">
                    {new Date(client.created_at).toLocaleDateString('ar-EG')}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500">إجمالي الطلبات</p>
                  <p className="text-gray-900">5 طلبات</p>
                </div>
              </div>
            </div>

            {/* إحصائيات سريعة */}
            <div className="bg-blue-50 rounded-lg p-4">
              <h5 className="font-medium text-blue-900 mb-3">إحصائيات العميل</h5>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-blue-700">آخر طلب</p>
                  <p className="font-medium text-blue-900">منذ 5 أيام</p>
                </div>
                <div>
                  <p className="text-blue-700">إجمالي المشتريات</p>
                  <p className="font-medium text-blue-900">12,500 د.ب</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-6">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md transition-colors"
            >
              إغلاق
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
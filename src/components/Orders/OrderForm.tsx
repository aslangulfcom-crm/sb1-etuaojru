import React, { useState } from 'react';
import { 
  ArrowRight, 
  Save, 
  Upload, 
  X, 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  Package, 
  Weight, 
  Ruler, 
  FileText,
  DollarSign,
  Calendar,
  Star,
  AlertCircle,
  Plus,
  Edit,
  CheckCircle
} from 'lucide-react';
import { Client, User as UserType } from '../../types';
import { useAuth } from '../../hooks/useAuth';

// فئات المنتجات الافتراضية
const defaultCategories = [
  'خاتم ذهب',
  'خاتم فضة',
  'سوار ذهب',
  'سوار فضة',
  'عقد ذهب',
  'عقد فضة',
  'أقراط ذهب',
  'أقراط فضة',
  'ساعة ذهبية',
  'ساعة فضية'
];

interface OrderFormProps {
  onBack: () => void;
  onSave: (orderData: any) => void;
  editingOrder?: any;
}

// بيانات وهمية للعملاء
const mockClients: Client[] = [
  {
    id: '1',
    name: 'فاطمة أحمد محمد',
    phone: '+973-3612-4567',
    email: 'fatima.ahmed@email.com',
    address: 'المنامة، حي السيف، شارع الملك فيصل',
    created_at: '2024-01-10T10:30:00Z'
  },
  {
    id: '2',
    name: 'محمد علي السعد',
    phone: '+973-3698-7654',
    email: 'mohammed.ali@email.com',
    address: 'المحرق، حي الحد، شارع الشيخ عيسى',
    created_at: '2024-01-08T14:20:00Z'
  }
];

// بيانات وهمية للصاغة
const mockJewelers: UserType[] = [
  {
    id: '3',
    name: 'أحمد الصائغ الأول',
    email: 'ahmed.jeweler@aslan.com',
    role: 'jeweler',
    permissions: [],
    language: 'ar',
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z'
  },
  {
    id: '4',
    name: 'سارة الصائغة الثانية',
    email: 'sara.jeweler@aslan.com',
    role: 'jeweler',
    permissions: [],
    language: 'ar',
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z'
  }
];

export const OrderForm: React.FC<OrderFormProps> = ({ onBack, onSave, editingOrder }) => {
  const { user } = useAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [clientSearchTerm, setClientSearchTerm] = useState('');
  const [showClientDropdown, setShowClientDropdown] = useState(false);
  const [categories, setCategories] = useState<string[]>(defaultCategories);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [newCategory, setNewCategory] = useState('');
  const [editingCategory, setEditingCategory] = useState<{ index: number; name: string } | null>(null);

  // قاعدة بيانات وهمية للأحجار المستخدمة مسبقاً
  const [usedStones] = useState<string[]>(['001', '002', '003', '015', '027', '045', '089', '156']);

  // بيانات النموذج
  const [formData, setFormData] = useState({
    // معلومات العميل
    clientId: editingOrder?.client_id || '',
    clientName: editingOrder?.client?.name || '',
    clientPhone: editingOrder?.client?.phone || '',
    clientEmail: editingOrder?.client?.email || '',
    clientAddress: editingOrder?.client?.address || '',
    clientNotes: editingOrder?.client?.notes || '',
    
    // تفاصيل المنتج
    category: editingOrder?.product_type || '',
    weight: editingOrder?.weight || '',
    material: editingOrder?.material || '',
    size: editingOrder?.size || '',
    stone: '',
    headSize: '',
    stoneSize: '',
    stoneCut: '',
    description: editingOrder?.description || '',
    
    // المعلومات المالية
    totalPrice: editingOrder?.total_price || '',
    costMaterials: editingOrder?.cost_materials || '',
    costLabor: editingOrder?.cost_labor || '',
    costAdditional: editingOrder?.cost_additional || '',
    
    // معلومات إضافية
    assignedJewelerId: editingOrder?.assigned_jeweler_id || '',
    deliveryDate: editingOrder?.delivery_date || '',
    
    // الملفات
    mainPdfFile: null as File | null,
    additionalFiles: [] as File[]
  });

  const canSeeFinancial = user?.role === 'admin';
  const isEditing = !!editingOrder;

  // فلترة العملاء حسب البحث
  const filteredClients = mockClients.filter(client =>
    client.name.toLowerCase().includes(clientSearchTerm.toLowerCase()) ||
    client.phone.includes(clientSearchTerm) ||
    client.email?.toLowerCase().includes(clientSearchTerm.toLowerCase())
  );

  // إغلاق القائمة المنسدلة عند النقر خارجها
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest('.relative')) {
        setShowClientDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // إزالة الخطأ عند التعديل
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleClientSelect = (clientId: string) => {
    const client = mockClients.find(c => c.id === clientId);
    if (client) {
      setFormData(prev => ({
        ...prev,
        clientId,
        clientName: client.name,
        clientPhone: client.phone,
        clientEmail: client.email || '',
        clientAddress: client.address || '',
        clientNotes: client.notes || ''
      }));
    }
  };

  const handleAddCategory = () => {
    if (newCategory.trim() && !categories.includes(newCategory.trim())) {
      setCategories(prev => [...prev, newCategory.trim()]);
      setNewCategory('');
      setShowCategoryModal(false);
    }
  };

  const handleEditCategory = (index: number, newName: string) => {
    if (newName.trim() && !categories.includes(newName.trim())) {
      const updatedCategories = [...categories];
      updatedCategories[index] = newName.trim();
      setCategories(updatedCategories);
      setEditingCategory(null);
    }
  };

  const handleDeleteCategory = (index: number) => {
    if (confirm('هل أنت متأكد من حذف هذه الفئة؟')) {
      setCategories(prev => prev.filter((_, i) => i !== index));
    }
  };

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (step === 1) {
      if (!formData.clientName.trim()) newErrors.clientName = 'اسم العميل مطلوب';
      if (!formData.clientPhone.trim()) newErrors.clientPhone = 'رقم الهاتف مطلوب';
    } else if (step === 2) {
      if (!formData.category.trim()) newErrors.category = 'الفئة مطلوبة';
      if (!formData.material.trim()) newErrors.material = 'الخامة مطلوبة';
      if (!formData.description.trim()) newErrors.description = 'الوصف مطلوب';
      
      // التحقق من رقم الحجر إذا تم إدخاله
      if (formData.stone.trim() && usedStones.includes(formData.stone.trim())) {
        newErrors.stone = 'رقم الحجر مستخدم مسبقاً، يرجى اختيار رقم آخر';
      }
    } else if (step === 3 && canSeeFinancial) {
      if (!formData.totalPrice) newErrors.totalPrice = 'السعر الإجمالي مطلوب';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    setCurrentStep(prev => prev - 1);
  };

  const handleSubmit = () => {
    if (validateStep(currentStep)) {
      // حساب الربح تلقائياً
      const totalCosts = (parseFloat(formData.costMaterials) || 0) + 
                        (parseFloat(formData.costLabor) || 0) + 
                        (parseFloat(formData.costAdditional) || 0);
      const profit = (parseFloat(formData.totalPrice) || 0) - totalCosts;

      const orderData = {
        ...formData,
        profit,
        status: isEditing ? editingOrder.status : 'new'
      };

      onSave(orderData);
    }
  };

  const steps = [
    { id: 1, title: 'معلومات العميل', icon: User },
    { id: 2, title: 'تفاصيل المنتج', icon: Package },
    ...(canSeeFinancial ? [{ id: 3, title: 'المعلومات المالية', icon: DollarSign }] : []),
    { id: canSeeFinancial ? 4 : 3, title: 'معلومات إضافية', icon: Calendar }
  ];

  const maxSteps = steps.length;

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
            <h1 className="text-2xl font-bold text-gray-900">
              {isEditing ? 'تعديل الطلب' : 'طلب جديد'}
            </h1>
            <p className="text-gray-600">
              {isEditing ? 'تعديل بيانات الطلب الحالي' : 'إنشاء طلب مجوهرات جديد'}
            </p>
          </div>
        </div>
      </div>

      {/* مؤشر التقدم */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">خطوات إنشاء الطلب</h3>
          <span className="text-sm text-gray-500">الخطوة {currentStep} من {maxSteps}</span>
        </div>
        
        <div className="flex items-center space-x-4 space-x-reverse">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isActive = currentStep === step.id;
            const isCompleted = currentStep > step.id;
            
            return (
              <React.Fragment key={step.id}>
                <div className={`flex items-center space-x-2 space-x-reverse ${
                  isActive ? 'text-blue-600' : isCompleted ? 'text-green-600' : 'text-gray-400'
                }`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    isActive ? 'bg-blue-100' : isCompleted ? 'bg-green-100' : 'bg-gray-100'
                  }`}>
                    {isCompleted ? (
                      <span className="text-sm font-bold">✓</span>
                    ) : (
                      <Icon className="w-4 h-4" />
                    )}
                  </div>
                  <span className="text-sm font-medium">{step.title}</span>
                </div>
                {index < steps.length - 1 && (
                  <div className={`flex-1 h-px ${
                    isCompleted ? 'bg-green-300' : 'bg-gray-200'
                  }`}></div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* محتوى النموذج */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        {/* الخطوة 1: معلومات العميل */}
        {currentStep === 1 && (
          <div className="space-y-6">
            <div className="flex items-center space-x-3 space-x-reverse mb-6">
              <User className="w-6 h-6 text-blue-600" />
              <h3 className="text-xl font-semibold text-gray-900">معلومات العميل</h3>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
                اختيار عميل موجود (اختياري)
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={clientSearchTerm}
                  onChange={(e) => setClientSearchTerm(e.target.value)}
                  onFocus={() => setShowClientDropdown(true)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-right"
                  placeholder="ابحث عن عميل موجود أو أدخل بيانات جديدة..."
                />
                
                {/* قائمة العملاء المنسدلة */}
                {showClientDropdown && filteredClients.length > 0 && (
                  <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-y-auto">
                    {filteredClients.map(client => (
                      <button
                        key={client.id}
                        type="button"
                        onClick={() => {
                          handleClientSelect(client.id);
                          setClientSearchTerm(client.name);
                          setShowClientDropdown(false);
                        }}
                        className="w-full px-4 py-3 text-right hover:bg-blue-50 focus:bg-blue-50 focus:outline-none border-b border-gray-100 last:border-b-0"
                      >
                        <div className="flex items-center justify-between">
                          <div className="text-right">
                            <p className="font-medium text-gray-900">{client.name}</p>
                            <p className="text-sm text-gray-600">{client.phone}</p>
                            {client.email && (
                              <p className="text-xs text-gray-500">{client.email}</p>
                            )}
                          </div>
                          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center ml-3">
                            <span className="text-sm font-medium text-blue-600">
                              {client.name.charAt(0)}
                            </span>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
                
                {/* رسالة عدم وجود نتائج */}
                {showClientDropdown && clientSearchTerm && filteredClients.length === 0 && (
                  <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg p-4 text-center">
                    <p className="text-gray-500 text-sm">لا توجد عملاء تطابق البحث</p>
                    <p className="text-xs text-gray-400 mt-1">يمكنك إدخال بيانات عميل جديد أدناه</p>
                  </div>
                )}
              </div>
              
              {/* زر مسح البحث */}
              {clientSearchTerm && (
                <button
                  type="button"
                  onClick={() => {
                    setClientSearchTerm('');
                    setShowClientDropdown(false);
                    // مسح بيانات العميل المحددة
                    setFormData(prev => ({
                      ...prev,
                      clientId: '',
                      clientName: '',
                      clientPhone: '',
                      clientEmail: '',
                      clientAddress: '',
                      clientNotes: ''
                    }));
                  }}
                  className="mt-2 text-sm text-blue-600 hover:text-blue-800 flex items-center space-x-1 space-x-reverse"
                >
                  <X className="w-4 h-4" />
                  <span>مسح الاختيار</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* اسم العميل */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
                  اسم العميل *
                </label>
                <input
                  type="text"
                  value={formData.clientName}
                  onChange={(e) => handleInputChange('clientName', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-right ${
                    errors.clientName ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="أدخل اسم العميل"
                />
                {errors.clientName && (
                  <p className="mt-1 text-sm text-red-600 flex items-center space-x-1 space-x-reverse">
                    <AlertCircle className="w-4 h-4" />
                    <span>{errors.clientName}</span>
                  </p>
                )}
              </div>

              {/* رقم الهاتف */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
                  رقم الهاتف *
                </label>
                <input
                  type="tel"
                  value={formData.clientPhone}
                  onChange={(e) => handleInputChange('clientPhone', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-right ${
                    errors.clientPhone ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="+973-xxxx-xxxx"
                />
                {errors.clientPhone && (
                  <p className="mt-1 text-sm text-red-600 flex items-center space-x-1 space-x-reverse">
                    <AlertCircle className="w-4 h-4" />
                    <span>{errors.clientPhone}</span>
                  </p>
                )}
              </div>

              {/* البريد الإلكتروني */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
                  البريد الإلكتروني
                </label>
                <input
                  type="email"
                  value={formData.clientEmail}
                  onChange={(e) => handleInputChange('clientEmail', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-right"
                  placeholder="example@email.com"
                />
              </div>

              {/* العنوان */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
                  العنوان
                </label>
                <input
                  type="text"
                  value={formData.clientAddress}
                  onChange={(e) => handleInputChange('clientAddress', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-right"
                  placeholder="عنوان العميل"
                />
              </div>
            </div>

            {/* ملاحظات العميل */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
                ملاحظات حول العميل
              </label>
              <textarea
                value={formData.clientNotes}
                onChange={(e) => handleInputChange('clientNotes', e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-right"
                placeholder="أي ملاحظات خاصة بالعميل أو تفضيلاته"
              />
            </div>
          </div>
        )}

        {/* الخطوة 2: تفاصيل المنتج */}
        {currentStep === 2 && (
          <div className="space-y-6">
            <div className="flex items-center space-x-3 space-x-reverse mb-6">
              <Package className="w-6 h-6 text-yellow-600" />
              <h3 className="text-xl font-semibold text-gray-900">تفاصيل المنتج</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* الفئة */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-medium text-gray-700 text-right">
                    الفئة *
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowCategoryModal(true)}
                    className="text-xs text-blue-600 hover:text-blue-800 flex items-center space-x-1 space-x-reverse"
                  >
                    <Plus className="w-3 h-3" />
                    <span>إدارة الفئات</span>
                  </button>
                </div>
                <select
                  value={formData.category}
                  onChange={(e) => handleInputChange('category', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-right ${
                    errors.category ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="">-- اختر الفئة --</option>
                  {categories.map((category, index) => (
                    <option key={index} value={category}>{category}</option>
                  ))}
                </select>
                {errors.category && (
                  <p className="mt-1 text-sm text-red-600 flex items-center space-x-1 space-x-reverse">
                    <AlertCircle className="w-4 h-4" />
                    <span>{errors.category}</span>
                  </p>
                )}
              </div>

              {/* الوزن */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
                  الوزن (جرام)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={formData.weight}
                  onChange={(e) => handleInputChange('weight', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-right"
                  placeholder="0.0"
                />
              </div>

              {/* الخامة */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
                  الخامة *
                </label>
                <input
                  type="text"
                  value={formData.material}
                  onChange={(e) => handleInputChange('material', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-right ${
                    errors.material ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="مثال: ذهب عيار 21، فضة عيار 925، بلاتين"
                />
                {errors.material && (
                  <p className="mt-1 text-sm text-red-600 flex items-center space-x-1 space-x-reverse">
                    <AlertCircle className="w-4 h-4" />
                    <span>{errors.material}</span>
                  </p>
                )}
              </div>

              {/* المقاس */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
                  المقاس
                </label>
                <input
                  type="text"
                  value={formData.size}
                  onChange={(e) => handleInputChange('size', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-right"
                  placeholder="مثال: 18، L، 60 سم"
                />
              </div>

              {/* الحجر */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
                  الحجر
                </label>
                <input
                  type="text"
                  value={formData.stone}
                  onChange={(e) => handleInputChange('stone', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-right ${
                    errors.stone ? 'border-red-500' : 
                    formData.stone.trim() && !usedStones.includes(formData.stone.trim()) ? 'border-green-500' : 'border-gray-300'
                  }`}
                  placeholder="رقم الحجر"
                />
                {errors.stone && (
                  <p className="mt-1 text-sm text-red-600 flex items-center space-x-1 space-x-reverse">
                    <AlertCircle className="w-4 h-4" />
                    <span>{errors.stone}</span>
                  </p>
                )}
                {formData.stone.trim() && !usedStones.includes(formData.stone.trim()) && !errors.stone && (
                  <p className="mt-1 text-sm text-green-600 flex items-center space-x-1 space-x-reverse">
                    <CheckCircle className="w-4 h-4" />
                    <span>رقم الحجر متاح</span>
                  </p>
                )}
              </div>

              {/* مقاس الرأس */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
                  مقاس الرأس
                </label>
                <input
                  type="text"
                  value={formData.headSize}
                  onChange={(e) => handleInputChange('headSize', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-right"
                  placeholder="مثال: 6 ملم، 8 ملم"
                />
              </div>

              {/* مقاس الحجر */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
                  مقاس الحجر بالملي
                </label>
                <input
                  type="text"
                  value={formData.stoneSize}
                  onChange={(e) => handleInputChange('stoneSize', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-right"
                  placeholder="مثال: 5x3 ملم، 6 ملم"
                />
              </div>

              {/* قصة الحجر */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
                  قصة الحجر
                </label>
                <input
                  type="text"
                  value={formData.stoneCut}
                  onChange={(e) => handleInputChange('stoneCut', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-right"
                  placeholder="مثال: دائري، مربع، بيضاوي، قطرة"
                />
              </div>
            </div>

            {/* الوصف */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
                وصف المنتج *
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                rows={4}
                className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-right ${
                  errors.description ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="وصف تفصيلي للمنتج المطلوب، التصميم، النقوش، الأحجار الكريمة، إلخ..."
              />
              {errors.description && (
                <p className="mt-1 text-sm text-red-600 flex items-center space-x-1 space-x-reverse">
                  <AlertCircle className="w-4 h-4" />
                  <span>{errors.description}</span>
                </p>
              )}
            </div>

            {/* رفع الملف الأساسي */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
                الملف الأساسي (PDF) *
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
                <Upload className="mx-auto h-12 w-12 text-gray-400" />
                <div className="mt-4">
                  <label className="cursor-pointer">
                    <span className="mt-2 block text-sm font-medium text-gray-900">
                      اضغط لرفع الملف الأساسي
                    </span>
                    <span className="mt-1 block text-xs text-gray-500">
                      PDF فقط، حد أقصى 10 ميجابايت
                    </span>
                    <input
                      type="file"
                      accept=".pdf"
                      onChange={(e) => handleInputChange('mainPdfFile', e.target.files?.[0] || null)}
                      className="hidden"
                    />
                  </label>
                </div>
                {formData.mainPdfFile && (
                  <div className="mt-4 flex items-center justify-center space-x-2 space-x-reverse">
                    <FileText className="w-4 h-4 text-green-600" />
                    <span className="text-sm text-green-600">{formData.mainPdfFile.name}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* الخطوة 3: المعلومات المالية (للمدير فقط) */}
        {currentStep === 3 && canSeeFinancial && (
          <div className="space-y-6">
            <div className="flex items-center space-x-3 space-x-reverse mb-6">
              <DollarSign className="w-6 h-6 text-green-600" />
              <h3 className="text-xl font-semibold text-gray-900">المعلومات المالية</h3>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
              <div className="flex items-start space-x-3 space-x-reverse">
                <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
                <div>
                  <h4 className="font-medium text-yellow-800">تنبيه مهم</h4>
                  <p className="text-sm text-yellow-700 mt-1">
                    هذه المعلومات سرية ولا تظهر للعميل أو الصائغ. يتم حساب الربح تلقائياً.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* السعر الإجمالي */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
                  السعر الإجمالي (د.ب) *
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.totalPrice}
                  onChange={(e) => handleInputChange('totalPrice', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-right ${
                    errors.totalPrice ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="0.00"
                />
                {errors.totalPrice && (
                  <p className="mt-1 text-sm text-red-600 flex items-center space-x-1 space-x-reverse">
                    <AlertCircle className="w-4 h-4" />
                    <span>{errors.totalPrice}</span>
                  </p>
                )}
              </div>

              {/* تكلفة المواد */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
                  تكلفة المواد (د.ب)
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.costMaterials}
                  onChange={(e) => handleInputChange('costMaterials', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-right"
                  placeholder="0.00"
                />
              </div>

              {/* تكلفة العمالة */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
                  تكلفة العمالة (د.ب)
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.costLabor}
                  onChange={(e) => handleInputChange('costLabor', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-right"
                  placeholder="0.00"
                />
              </div>

              {/* تكاليف إضافية */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
                  تكاليف إضافية (د.ب)
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.costAdditional}
                  onChange={(e) => handleInputChange('costAdditional', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-right"
                  placeholder="0.00"
                />
              </div>
            </div>

            {/* عرض الربح المحسوب */}
            {formData.totalPrice && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <h4 className="font-medium text-green-800 mb-2">ملخص مالي</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-green-700">إجمالي التكاليف</p>
                    <p className="font-bold text-green-900">
                      {((parseFloat(formData.costMaterials) || 0) + 
                        (parseFloat(formData.costLabor) || 0) + 
                        (parseFloat(formData.costAdditional) || 0)).toLocaleString()} د.ب
                    </p>
                  </div>
                  <div>
                    <p className="text-green-700">السعر النهائي</p>
                    <p className="font-bold text-green-900">
                      {parseFloat(formData.totalPrice).toLocaleString()} د.ب
                    </p>
                  </div>
                  <div>
                    <p className="text-green-700">صافي الربح</p>
                    <p className="font-bold text-green-900">
                      {((parseFloat(formData.totalPrice) || 0) - 
                        ((parseFloat(formData.costMaterials) || 0) + 
                         (parseFloat(formData.costLabor) || 0) + 
                         (parseFloat(formData.costAdditional) || 0))).toLocaleString()} د.ب
                    </p>
                  </div>
                  <div>
                    <p className="text-green-700">هامش الربح</p>
                    <p className="font-bold text-green-900">
                      {formData.totalPrice ? 
                        (((parseFloat(formData.totalPrice) - 
                           ((parseFloat(formData.costMaterials) || 0) + 
                            (parseFloat(formData.costLabor) || 0) + 
                            (parseFloat(formData.costAdditional) || 0))) / 
                          parseFloat(formData.totalPrice)) * 100).toFixed(1) : '0'}%
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* الخطوة الأخيرة: معلومات إضافية */}
        {currentStep === (canSeeFinancial ? 4 : 3) && (
          <div className="space-y-6">
            <div className="flex items-center space-x-3 space-x-reverse mb-6">
              <Calendar className="w-6 h-6 text-purple-600" />
              <h3 className="text-xl font-semibold text-gray-900">معلومات إضافية</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* الصائغ المسؤول */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
                  الصائغ المسؤول
                </label>
                <select
                  value={formData.assignedJewelerId}
                  onChange={(e) => handleInputChange('assignedJewelerId', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-right"
                >
                  <option value="">-- اختر الصائغ المسؤول --</option>
                  {mockJewelers.map(jeweler => (
                    <option key={jeweler.id} value={jeweler.id}>
                      {jeweler.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* موعد التسليم المتوقع */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
                  موعد التسليم المتوقع
                </label>
                <input
                  type="date"
                  value={formData.deliveryDate}
                  onChange={(e) => handleInputChange('deliveryDate', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-right"
                />
              </div>
            </div>

            {/* ملفات إضافية */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
                ملفات إضافية (اختياري)
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
                <Upload className="mx-auto h-12 w-12 text-gray-400" />
                <div className="mt-4">
                  <label className="cursor-pointer">
                    <span className="mt-2 block text-sm font-medium text-gray-900">
                      اضغط لرفع ملفات إضافية
                    </span>
                    <span className="mt-1 block text-xs text-gray-500">
                      صور، رسومات، ملفات PDF إضافية
                    </span>
                    <input
                      type="file"
                      multiple
                      accept="image/*,.pdf"
                      onChange={(e) => handleInputChange('additionalFiles', Array.from(e.target.files || []))}
                      className="hidden"
                    />
                  </label>
                </div>
                {formData.additionalFiles.length > 0 && (
                  <div className="mt-4 space-y-2">
                    {formData.additionalFiles.map((file, index) => (
                      <div key={index} className="flex items-center justify-center space-x-2 space-x-reverse">
                        <FileText className="w-4 h-4 text-green-600" />
                        <span className="text-sm text-green-600">{file.name}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* أزرار التنقل */}
        <div className="flex items-center justify-between pt-6 border-t border-gray-200">
          <div>
            {currentStep > 1 && (
              <button
                onClick={handlePrevious}
                className="flex items-center space-x-2 space-x-reverse px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
              >
                <ArrowRight className="w-4 h-4" />
                <span>السابق</span>
              </button>
            )}
          </div>

          <div>
            {currentStep < maxSteps ? (
              <button
                onClick={handleNext}
                className="flex items-center space-x-2 space-x-reverse px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors"
              >
                <span>التالي</span>
                <ArrowRight className="w-4 h-4 rotate-180" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="flex items-center space-x-2 space-x-reverse px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-md transition-colors"
              >
                <Save className="w-4 h-4" />
                <span>{isEditing ? 'تحديث الطلب' : 'إنشاء الطلب'}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* نافذة إدارة الفئات */}
      {showCategoryModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">إدارة فئات المنتجات</h3>
                <button
                  onClick={() => {
                    setShowCategoryModal(false);
                    setNewCategory('');
                    setEditingCategory(null);
                  }}
                  className="text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* إضافة فئة جديدة */}
              <div className="mb-6 p-4 bg-blue-50 rounded-lg">
                <h4 className="font-medium text-blue-900 mb-3">إضافة فئة جديدة</h4>
                <div className="flex items-center space-x-2 space-x-reverse">
                  <input
                    type="text"
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    placeholder="اسم الفئة الجديدة"
                    className="flex-1 px-3 py-2 border border-blue-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-right"
                    onKeyPress={(e) => e.key === 'Enter' && handleAddCategory()}
                  />
                  <button
                    onClick={handleAddCategory}
                    disabled={!newCategory.trim() || categories.includes(newCategory.trim())}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white rounded-md transition-colors"
                  >
                    إضافة
                  </button>
                </div>
                {newCategory.trim() && categories.includes(newCategory.trim()) && (
                  <p className="text-xs text-red-600 mt-1">هذه الفئة موجودة بالفعل</p>
                )}
              </div>

              {/* قائمة الفئات الحالية */}
              <div>
                <h4 className="font-medium text-gray-900 mb-3">الفئات الحالية ({categories.length})</h4>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {categories.map((category, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      {editingCategory?.index === index ? (
                        <div className="flex items-center space-x-2 space-x-reverse flex-1">
                          <input
                            type="text"
                            value={editingCategory.name}
                            onChange={(e) => setEditingCategory({ ...editingCategory, name: e.target.value })}
                            className="flex-1 px-2 py-1 border border-gray-300 rounded text-right text-sm"
                            onKeyPress={(e) => {
                              if (e.key === 'Enter') {
                                handleEditCategory(index, editingCategory.name);
                              }
                            }}
                            autoFocus
                          />
                          <button
                            onClick={() => handleEditCategory(index, editingCategory.name)}
                            className="text-green-600 hover:text-green-800 p-1"
                          >
                            <Save className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setEditingCategory(null)}
                            className="text-gray-600 hover:text-gray-800 p-1"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <>
                          <span className="text-gray-900 font-medium">{category}</span>
                          <div className="flex items-center space-x-1 space-x-reverse">
                            <button
                              onClick={() => setEditingCategory({ index, name: category })}
                              className="text-blue-600 hover:text-blue-800 p-1 rounded hover:bg-blue-50"
                              title="تعديل"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteCategory(index)}
                              className="text-red-600 hover:text-red-800 p-1 rounded hover:bg-red-50"
                              title="حذف"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end pt-6 border-t border-gray-200 mt-6">
                <button
                  onClick={() => {
                    setShowCategoryModal(false);
                    setNewCategory('');
                    setEditingCategory(null);
                  }}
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
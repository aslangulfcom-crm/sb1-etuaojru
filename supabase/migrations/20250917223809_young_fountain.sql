/*
  # إنشاء المستخدمين الأساسيين لنظام مجوهرات أصلان

  هذا الملف يحتوي على تعليمات إنشاء المستخدمين الأساسيين.
  يجب تنفيذ هذه الخطوات في Supabase Dashboard > Authentication > Users
*/

-- ==========================================
-- تعليمات إنشاء المستخدمين
-- ==========================================

/*
  الخطوة 1: إنشاء المستخدم الإداري
  
  في Supabase Dashboard:
  1. اذهب إلى Authentication > Users
  2. اضغط "Add user"
  3. املأ البيانات:
     - Email: admin@aslanjewels.com
     - Password: AslanAdmin2024!
     - Auto Confirm User: ✅ مفعل
  4. اضغط "Create user"
  
  ثم نفذ هذا الكود في SQL Editor:
*/

UPDATE auth.users 
SET raw_user_meta_data = jsonb_build_object(
    'role', 'admin',
    'name', 'مدير النظام',
    'language', 'ar',
    'permissions', '["all"]'
)
WHERE email = 'admin@aslanjewels.com';

/*
  الخطوة 2: إنشاء موظف الاستقبال
  
  في Supabase Dashboard:
  1. اذهب إلى Authentication > Users
  2. اضغط "Add user"
  3. املأ البيانات:
     - Email: employee@aslanjewels.com
     - Password: AslanEmployee2024!
     - Auto Confirm User: ✅ مفعل
  4. اضغط "Create user"
  
  ثم نفذ هذا الكود في SQL Editor:
*/

UPDATE auth.users 
SET raw_user_meta_data = jsonb_build_object(
    'role', 'employee',
    'name', 'موظف الاستقبال',
    'language', 'ar',
    'permissions', '["create_order", "edit_order", "view_orders", "manage_clients"]'
)
WHERE email = 'employee@aslanjewels.com';

/*
  الخطوة 3: إنشاء الصائغ الأول
  
  في Supabase Dashboard:
  1. اذهب إلى Authentication > Users
  2. اضغط "Add user"
  3. املأ البيانات:
     - Email: jeweler@aslanjewels.com
     - Password: AslanJeweler2024!
     - Auto Confirm User: ✅ مفعل
  4. اضغط "Create user"
  
  ثم نفذ هذا الكود في SQL Editor:
*/

UPDATE auth.users 
SET raw_user_meta_data = jsonb_build_object(
    'role', 'jeweler',
    'name', 'الصائغ الأول',
    'language', 'ar',
    'permissions', '["view_assigned_orders", "update_order_status", "add_notes"]'
)
WHERE email = 'jeweler@aslanjewels.com';

-- ==========================================
-- إدراج طلبات تجريبية (بعد إنشاء المستخدمين)
-- ==========================================

/*
  بعد إنشاء المستخدمين، يمكنك إدراج بعض الطلبات التجريبية:
  
  ملاحظة: استبدل 'jeweler-user-id' بالـ ID الحقيقي للصائغ من جدول auth.users
*/

-- الحصول على IDs المستخدمين
DO $$
DECLARE
    admin_id UUID;
    employee_id UUID;
    jeweler_id UUID;
    client1_id UUID;
    client2_id UUID;
BEGIN
    -- الحصول على IDs المستخدمين
    SELECT id INTO admin_id FROM auth.users WHERE email = 'admin@aslanjewels.com';
    SELECT id INTO employee_id FROM auth.users WHERE email = 'employee@aslanjewels.com';
    SELECT id INTO jeweler_id FROM auth.users WHERE email = 'jeweler@aslanjewels.com';
    
    -- الحصول على IDs العملاء
    SELECT id INTO client1_id FROM clients WHERE name = 'فاطمة أحمد محمد';
    SELECT id INTO client2_id FROM clients WHERE name = 'محمد علي السعد';
    
    -- إدراج طلبات تجريبية
    IF jeweler_id IS NOT NULL AND client1_id IS NOT NULL THEN
        INSERT INTO orders (
            client_id, product_type, weight, material, size, description,
            status, assigned_jeweler_id, total_price, cost_materials, cost_labor, cost_additional,
            delivery_date
        ) VALUES
        (
            client1_id, 'خاتم ذهب عيار 21', 15.5, 'ذهب عيار 21', '18',
            'خاتم ذهب عيار 21 مع نقوش إسلامية تقليدية، تصميم كلاسيكي أنيق',
            'in_progress', jeweler_id, 2500.00, 1800.00, 400.00, 100.00,
            CURRENT_DATE + INTERVAL '14 days'
        );
    END IF;
    
    IF jeweler_id IS NOT NULL AND client2_id IS NOT NULL THEN
        INSERT INTO orders (
            client_id, product_type, weight, material, size, description,
            status, assigned_jeweler_id, total_price, cost_materials, cost_labor, cost_additional,
            delivery_date
        ) VALUES
        (
            client2_id, 'سوار فضة مع أحجار', 25.0, 'فضة عيار 925', 'L',
            'سوار فضة عيار 925 مرصع بأحجار كريمة ملونة، تصميم عصري',
            'new', NULL, 1800.00, 1200.00, 300.00, 50.00,
            CURRENT_DATE + INTERVAL '21 days'
        );
    END IF;
END $$;

-- ==========================================
-- معلومات تسجيل الدخول
-- ==========================================

/*
  بيانات تسجيل الدخول للنظام:
  
  المدير:
  - Email: admin@aslanjewels.com
  - Password: AslanAdmin2024!
  
  موظف الاستقبال:
  - Email: employee@aslanjewels.com
  - Password: AslanEmployee2024!
  
  الصائغ:
  - Email: jeweler@aslanjewels.com
  - Password: AslanJeweler2024!
  
  ⚠️ مهم: غير كلمات المرور هذه بعد أول تسجيل دخول!
*/
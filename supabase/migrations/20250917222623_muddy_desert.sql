/*
  # إنشاء المستخدم الإداري الأول

  هذا الملف يحتوي على تعليمات لإنشاء المستخدم الإداري الأول
  يجب تنفيذ هذه الخطوات بعد إنشاء الجداول وتفعيل Authentication في Supabase
*/

-- ملاحظة: هذه الخطوات يجب تنفيذها من خلال Supabase Dashboard

/*
الخطوة 1: إنشاء المستخدم في Authentication
1. اذهب إلى Supabase Dashboard
2. اختر Authentication > Users
3. اضغط "Add user"
4. أدخل البيانات التالية:
   - Email: admin@aslanjewels.com
   - Password: [كلمة مرور قوية]
   - Email Confirm: true

الخطوة 2: تحديث بيانات المستخدم
بعد إنشاء المستخدم، نفذ هذا الاستعلام في SQL Editor:
*/

-- تحديث بيانات المستخدم الإداري
UPDATE auth.users 
SET raw_user_meta_data = jsonb_build_object(
    'role', 'admin',
    'name', 'مدير النظام',
    'language', 'ar',
    'permissions', '["all"]'
)
WHERE email = 'admin@aslanjewels.com';

/*
الخطوة 3: إنشاء مستخدمين إضافيين للاختبار

-- موظف استقبال
1. أنشئ مستخدم جديد:
   - Email: employee@aslanjewels.com
   - Password: [كلمة مرور قوية]

2. نفذ هذا الاستعلام:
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
-- صائغ
1. أنشئ مستخدم جديد:
   - Email: jeweler@aslanjewels.com
   - Password: [كلمة مرور قوية]

2. نفذ هذا الاستعلام:
*/

UPDATE auth.users 
SET raw_user_meta_data = jsonb_build_object(
    'role', 'jeweler',
    'name', 'الصائغ الأول',
    'language', 'ar',
    'permissions', '["view_assigned_orders", "update_order_status", "add_notes"]'
)
WHERE email = 'jeweler@aslanjewels.com';

/*
الخطوة 4: التحقق من إنشاء المستخدمين
نفذ هذا الاستعلام للتأكد من إنشاء المستخدمين بنجاح:
*/

SELECT 
    id,
    email,
    raw_user_meta_data->>'name' as name,
    raw_user_meta_data->>'role' as role,
    created_at
FROM auth.users
WHERE email IN ('admin@aslanjewels.com', 'employee@aslanjewels.com', 'jeweler@aslanjewels.com')
ORDER BY created_at;
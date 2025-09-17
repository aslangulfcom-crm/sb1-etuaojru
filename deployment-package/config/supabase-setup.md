# 🔧 دليل إعداد Supabase لنظام مجوهرات أصلان

## الخطوة 1: إنشاء مشروع Supabase

### 1.1 التسجيل وإنشاء المشروع
1. اذهب إلى https://supabase.com
2. اضغط "Start your project"
3. سجل دخول بـ GitHub أو أنشئ حساب جديد
4. اضغط "New Project"
5. اختر Organization أو أنشئ واحدة جديدة
6. املأ بيانات المشروع:
   - **Name**: `aslan-jewelry`
   - **Database Password**: `AslanDB2024!` (احفظها!)
   - **Region**: اختر أقرب منطقة (مثل Frankfurt أو Singapore)
7. اضغط "Create new project"
8. انتظر 2-3 دقائق حتى يكتمل الإعداد

### 1.2 الحصول على مفاتيح API
1. في لوحة تحكم المشروع، اذهب إلى **Settings** (الإعدادات)
2. اضغط على **API** في القائمة الجانبية
3. احفظ هذه القيم:
   - **Project URL**: `https://xxxxx.supabase.co`
   - **anon public**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`
   - **service_role**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...` (سري!)

## الخطوة 2: إنشاء قاعدة البيانات

### 2.1 تنفيذ ملفات SQL
1. اذهب إلى **SQL Editor** في لوحة تحكم Supabase
2. نفذ الملفات بالترتيب التالي:

#### أ) إنشاء الجداول
```sql
-- انسخ والصق محتوى ملف: database/01_create_tables.sql
-- اضغط "Run" أو Ctrl+Enter
```

#### ب) إنشاء سياسات الأمان
```sql
-- انسخ والصق محتوى ملف: database/02_create_policies.sql
-- اضغط "Run" أو Ctrl+Enter
```

#### ج) إدراج البيانات الافتراضية
```sql
-- انسخ والصق محتوى ملف: database/03_insert_default_data.sql
-- اضغط "Run" أو Ctrl+Enter
```

### 2.2 التحقق من إنشاء الجداول
1. اذهب إلى **Table Editor**
2. يجب أن ترى الجداول التالية:
   - `clients` (العملاء)
   - `orders` (الطلبات)
   - `order_timeline` (تتبع الطلبات)
   - `order_notes` (ملاحظات الطلبات)
   - `order_files` (ملفات الطلبات)
   - `notifications` (الإشعارات)
   - `used_stones` (الأحجار المستخدمة)
   - `system_settings` (إعدادات النظام)

## الخطوة 3: إنشاء المستخدمين

### 3.1 إنشاء المستخدم الإداري
1. اذهب إلى **Authentication** > **Users**
2. اضغط **"Add user"**
3. املأ البيانات:
   - **Email**: `admin@aslanjewels.com`
   - **Password**: `AslanAdmin2024!`
   - **Auto Confirm User**: ✅ مفعل
4. اضغط **"Create user"**

### 3.2 تحديث بيانات المستخدم الإداري
1. ارجع إلى **SQL Editor**
2. نفذ هذا الكود:
```sql
UPDATE auth.users 
SET raw_user_meta_data = jsonb_build_object(
    'role', 'admin',
    'name', 'مدير النظام',
    'language', 'ar',
    'permissions', '["all"]'
)
WHERE email = 'admin@aslanjewels.com';
```

### 3.3 إنشاء المستخدمين الإضافيين (اختياري)
كرر نفس العملية لإنشاء:

**موظف الاستقبال:**
- Email: `employee@aslanjewels.com`
- Password: `AslanEmployee2024!`
- ثم نفذ:
```sql
UPDATE auth.users 
SET raw_user_meta_data = jsonb_build_object(
    'role', 'employee',
    'name', 'موظف الاستقبال',
    'language', 'ar'
)
WHERE email = 'employee@aslanjewels.com';
```

**الصائغ:**
- Email: `jeweler@aslanjewels.com`
- Password: `AslanJeweler2024!`
- ثم نفذ:
```sql
UPDATE auth.users 
SET raw_user_meta_data = jsonb_build_object(
    'role', 'jeweler',
    'name', 'الصائغ الأول',
    'language', 'ar'
)
WHERE email = 'jeweler@aslanjewels.com';
```

## الخطوة 4: إعداد Storage (اختياري)

### 4.1 إنشاء Bucket للملفات
1. اذهب إلى **Storage**
2. اضغط **"New bucket"**
3. اسم الـ Bucket: `order-files`
4. اجعله **Public**: ❌ غير مفعل (للأمان)
5. اضغط **"Create bucket"**

### 4.2 إعداد سياسات Storage
```sql
-- السماح للمستخدمين المصرح لهم برفع الملفات
CREATE POLICY "المستخدمون المصرح لهم يمكنهم رفع الملفات"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'order-files');

-- السماح للمستخدمين المصرح لهم بعرض الملفات
CREATE POLICY "المستخدمون المصرح لهم يمكنهم عرض الملفات"
ON storage.objects FOR SELECT
TO authenticated
USING (bucket_id = 'order-files');
```

## الخطوة 5: اختبار الإعداد

### 5.1 اختبار الاتصال
1. في **SQL Editor**، نفذ:
```sql
SELECT 'قاعدة البيانات تعمل بنجاح!' as status;
```

### 5.2 اختبار البيانات
```sql
-- عرض العملاء
SELECT * FROM clients LIMIT 5;

-- عرض الإعدادات
SELECT * FROM system_settings WHERE category = 'company';

-- عرض المستخدمين
SELECT email, raw_user_meta_data->>'role' as role, raw_user_meta_data->>'name' as name 
FROM auth.users;
```

## 🎉 تم الإعداد بنجاح!

الآن لديك:
- ✅ مشروع Supabase جاهز
- ✅ قاعدة بيانات كاملة مع 8 جداول
- ✅ سياسات أمان شاملة
- ✅ مستخدم إداري جاهز
- ✅ بيانات تجريبية

## 📝 معلومات مهمة للاحتفاظ بها:

```
Project URL: https://xxxxx.supabase.co
Anon Key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Database Password: AslanDB2024!

Admin Login:
Email: admin@aslanjewels.com
Password: AslanAdmin2024!
```

**⚠️ احتفظ بهذه المعلومات في مكان آمن!**
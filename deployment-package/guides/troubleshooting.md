# 🔧 دليل حل المشاكل - نظام مجوهرات أصلان

## 🚨 المشاكل الشائعة وحلولها

---

## 1. مشاكل الصفحة البيضاء

### المشكلة: الموقع يظهر صفحة بيضاء فارغة
**الأعراض:**
- صفحة بيضاء بدون محتوى
- لا توجد رسائل خطأ ظاهرة

**الحلول:**

#### الحل 1: فحص Console
1. اضغط **F12** في المتصفح
2. اذهب إلى تبويب **Console**
3. ابحث عن رسائل خطأ حمراء
4. إذا وجدت خطأ "Failed to load resource"، تابع الحل 2

#### الحل 2: فحص ملف .htaccess
1. تأكد من وجود ملف `.htaccess` في `public_html`
2. إذا لم يكن موجوداً، ارفعه من مجلد `website-files/`
3. تأكد من أن محتوى الملف صحيح:
```apache
Options -MultiViews
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]
```

#### الحل 3: فحص الملفات
1. تأكد من وجود `index.html` في `public_html`
2. تأكد من وجود مجلد `assets/` مع جميع الملفات
3. تحقق من أن أسماء الملفات صحيحة (حساسة للأحرف)

---

## 2. مشاكل تسجيل الدخول

### المشكلة: "بيانات تسجيل الدخول غير صحيحة"
**الأعراض:**
- رسالة خطأ عند محاولة تسجيل الدخول
- لا يمكن الدخول حتى بالبيانات الصحيحة

**الحلول:**

#### الحل 1: التحقق من المستخدم في Supabase
1. اذهب إلى Supabase Dashboard
2. **Authentication > Users**
3. تأكد من وجود المستخدم `admin@aslanjewels.com`
4. إذا لم يكن موجوداً، أنشئه مرة أخرى

#### الحل 2: إعادة تعيين كلمة المرور
1. في Supabase Dashboard > Authentication > Users
2. اضغط على المستخدم
3. اضغط **"Reset Password"**
4. أدخل كلمة مرور جديدة: `AslanAdmin2024!`

#### الحل 3: التحقق من Role
1. في Supabase > SQL Editor
2. نفذ هذا الكود:
```sql
SELECT email, raw_user_meta_data 
FROM auth.users 
WHERE email = 'admin@aslanjewels.com';
```
3. تأكد من أن `role` = `admin`

#### الحل 4: تحديث بيانات المستخدم
```sql
UPDATE auth.users 
SET raw_user_meta_data = jsonb_build_object(
    'role', 'admin',
    'name', 'مدير النظام',
    'language', 'ar'
)
WHERE email = 'admin@aslanjewels.com';
```

---

## 3. مشاكل قاعدة البيانات

### المشكلة: "خطأ في الاتصال بقاعدة البيانات"
**الأعراض:**
- رسائل خطأ عند تحميل البيانات
- لا تظهر الطلبات أو العملاء

**الحلول:**

#### الحل 1: التحقق من مفاتيح API
1. في Supabase Dashboard > Settings > API
2. تأكد من صحة:
   - Project URL
   - anon public key
3. قارنها مع القيم في ملفات الموقع

#### الحل 2: التحقق من الجداول
1. في Supabase > Table Editor
2. تأكد من وجود جميع الجداول:
   - clients
   - orders
   - order_timeline
   - order_notes
   - order_files
   - notifications
   - used_stones
   - system_settings

#### الحل 3: إعادة إنشاء الجداول
1. في SQL Editor، نفذ:
```sql
-- حذف الجداول الموجودة (احذر!)
DROP TABLE IF EXISTS order_files CASCADE;
DROP TABLE IF EXISTS order_notes CASCADE;
DROP TABLE IF EXISTS order_timeline CASCADE;
DROP TABLE IF EXISTS notifications CASCADE;
DROP TABLE IF EXISTS orders CASCADE;
DROP TABLE IF EXISTS clients CASCADE;
DROP TABLE IF EXISTS used_stones CASCADE;
DROP TABLE IF EXISTS system_settings CASCADE;
```
2. ثم نفذ ملف `01_create_tables.sql` مرة أخرى

---

## 4. مشاكل SSL والأمان

### المشكلة: "الموقع غير آمن" أو مشاكل HTTPS
**الأعراض:**
- تحذير أمان في المتصفح
- الموقع لا يعمل مع HTTPS

**الحلول:**

#### الحل 1: تفعيل SSL في Hostinger
1. hPanel > Security > SSL/TLS
2. اختر الدومين `aslanjewels.com`
3. فعل **"Force HTTPS"**
4. انتظر 10-15 دقيقة

#### الحل 2: فحص إعدادات الدومين
1. تأكد من أن الدومين يشير إلى Hostinger
2. فحص DNS settings
3. تأكد من عدم وجود Cloudflare أو CDN يتداخل

#### الحل 3: مسح Cache المتصفح
1. اضغط **Ctrl+Shift+Delete**
2. احذف Cache والCookies
3. أعد تحميل الصفحة

---

## 5. مشاكل الأداء

### المشكلة: الموقع بطيء جداً
**الأعراض:**
- تحميل بطيء للصفحات
- انتظار طويل عند تسجيل الدخول

**الحلول:**

#### الحل 1: فحص استخدام Supabase
1. Supabase Dashboard > Settings > Usage
2. تحقق من عدد الطلبات
3. إذا تجاوزت الحد المجاني، فكر في الترقية

#### الحل 2: تحسين قاعدة البيانات
```sql
-- إعادة بناء الفهارس
REINDEX DATABASE postgres;

-- تحليل الجداول
ANALYZE clients;
ANALYZE orders;
ANALYZE order_timeline;
```

#### الحل 3: تحسين الاستعلامات
1. في Supabase > SQL Editor
2. فحص الاستعلامات البطيئة:
```sql
SELECT query, mean_exec_time, calls 
FROM pg_stat_statements 
ORDER BY mean_exec_time DESC 
LIMIT 10;
```

---

## 6. مشاكل الملفات والرفع

### المشكلة: لا يمكن رفع الملفات
**الأعراض:**
- خطأ عند رفع PDF أو صور
- الملفات لا تظهر

**الحلول:**

#### الحل 1: إعداد Storage في Supabase
1. Supabase > Storage
2. أنشئ bucket جديد: `order-files`
3. اضبط السياسات:
```sql
CREATE POLICY "المستخدمون يمكنهم رفع الملفات"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'order-files');
```

#### الحل 2: فحص حجم الملفات
1. تأكد من أن الملفات أقل من 10 ميجابايت
2. تأكد من نوع الملف (PDF, JPG, PNG)

---

## 7. مشاكل الصلاحيات

### المشكلة: "ليس لديك صلاحية للوصول"
**الأعراض:**
- لا يمكن رؤية بعض الصفحات
- رسائل خطأ صلاحيات

**الحلول:**

#### الحل 1: التحقق من Role المستخدم
```sql
SELECT email, raw_user_meta_data->>'role' as role
FROM auth.users 
WHERE email = 'admin@aslanjewels.com';
```

#### الحل 2: تحديث الصلاحيات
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

#### الحل 3: إعادة تسجيل الدخول
1. سجل خروج من النظام
2. امسح cache المتصفح
3. سجل دخول مرة أخرى

---

## 8. مشاكل عامة

### المشكلة: النظام لا يعمل بشكل صحيح
**خطوات التشخيص العامة:**

#### 1. فحص المتصفح
- اضغط F12
- تحقق من Console للأخطاء
- تحقق من Network للطلبات الفاشلة

#### 2. فحص Supabase
- تحقق من حالة المشروع
- راجع Logs في Dashboard
- تأكد من عدم تجاوز الحدود

#### 3. فحص Hostinger
- تحقق من حالة الاستضافة
- راجع File Manager للملفات
- تأكد من تفعيل SSL

#### 4. اختبار الاتصال
```sql
-- في Supabase SQL Editor
SELECT 'قاعدة البيانات تعمل!' as status;
```

---

## 📞 الحصول على المساعدة

### معلومات مهمة للدعم الفني:
```
الموقع: https://aslanjewels.com
Supabase Project: aslan-jewelry
Database: PostgreSQL
Hosting: Hostinger
Domain: aslanjewels.com
```

### خطوات جمع معلومات الخطأ:
1. **لقطة شاشة للخطأ**
2. **رسائل Console (F12)**
3. **تفاصيل المتصفح والنظام**
4. **الخطوات التي أدت للخطأ**

### نصائح الصيانة الدورية:
- **أسبوعياً:** فحص النسخ الاحتياطية
- **شهرياً:** مراجعة استخدام قاعدة البيانات
- **ربع سنوياً:** تحديث كلمات المرور

---

**💡 نصيحة:** احتفظ بنسخة احتياطية من قاعدة البيانات دائماً قبل إجراء أي تغييرات!
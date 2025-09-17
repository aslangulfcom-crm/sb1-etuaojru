# دليل نشر مجوهرات أصلان على Hostinger - خطوة بخطوة

## 🎯 **المتطلبات الأساسية**
- حساب Hostinger نشط
- دومين aslanjewels.com
- حساب Supabase (مجاني)

---

## 📋 **الخطوة 1: إعداد قاعدة البيانات (Supabase)**

### 1.1 إنشاء مشروع Supabase
1. اذهب إلى https://supabase.com
2. اضغط "Start your project"
3. سجل دخول أو أنشئ حساب جديد
4. اضغط "New Project"
5. املأ البيانات:
   - **Name**: aslan-jewelry
   - **Database Password**: [كلمة مرور قوية - احتفظ بها]
   - **Region**: اختر أقرب منطقة (مثل Frankfurt)
6. اضغط "Create new project"
7. انتظر حتى يكتمل الإعداد (2-3 دقائق)

### 1.2 الحصول على مفاتيح API
1. في لوحة تحكم Supabase، اذهب إلى **Settings** > **API**
2. احفظ هذه القيم:
   - **Project URL**: `https://xxxxx.supabase.co`
   - **anon public**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`
   - **service_role**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`

### 1.3 إنشاء جداول قاعدة البيانات
1. اذهب إلى **SQL Editor**
2. انسخ والصق محتوى ملف `database/01_create_tables.sql`
3. اضغط **Run**
4. كرر العملية مع الملفات التالية بالترتيب:
   - `database/02_create_policies.sql`
   - `database/03_insert_default_data.sql`

### 1.4 إنشاء المستخدمين
1. اذهب إلى **Authentication** > **Users**
2. اضغط **Add user**
3. أنشئ المستخدم الإداري:
   - **Email**: admin@aslanjewels.com
   - **Password**: [كلمة مرور قوية]
   - **Auto Confirm User**: ✅ مفعل
4. اضغط **Create user**
5. اذهب إلى **SQL Editor** ونفذ:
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

---

## 🔧 **الخطوة 2: تحضير ملفات النظام**

### 2.1 تحديث متغيرات البيئة
1. افتح ملف `.env.production`
2. استبدل القيم:
```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-from-step-1.2
VITE_SITE_URL=https://aslanjewels.com
VITE_APP_NAME=مجوهرات أصلان
```

### 2.2 بناء النظام
في terminal أو command prompt:
```bash
npm install
npm run build:prod
```

---

## 🌐 **الخطوة 3: رفع الملفات إلى Hostinger**

### 3.1 الوصول إلى File Manager
1. سجل دخول إلى hPanel في Hostinger
2. اذهب إلى **Files** > **File Manager**
3. اختر الدومين `aslanjewels.com`
4. ادخل إلى مجلد `public_html`

### 3.2 تنظيف المجلد
1. حدد جميع الملفات الموجودة في `public_html`
2. اضغط **Delete** لحذفها

### 3.3 رفع ملفات النظام
1. اضغط **Upload Files**
2. ارفع جميع محتويات مجلد `dist` الذي تم إنشاؤه
3. ارفع ملف `.htaccess` إلى نفس المجلد
4. تأكد من أن الملفات مرفوعة بنجاح

---

## 🔒 **الخطوة 4: تفعيل SSL**

### 4.1 تفعيل شهادة SSL
1. في hPanel، اذهب إلى **Security** > **SSL/TLS**
2. اختر الدومين `aslanjewels.com`
3. اضغط **Manage**
4. فعل **Force HTTPS**
5. انتظر حتى يكتمل التفعيل (5-10 دقائق)

---

## ✅ **الخطوة 5: اختبار النظام**

### 5.1 الوصول إلى النظام
1. اذهب إلى https://aslanjewels.com
2. يجب أن تظهر صفحة تسجيل الدخول

### 5.2 تسجيل الدخول
1. استخدم البيانات:
   - **Email**: admin@aslanjewels.com
   - **Password**: [كلمة المرور التي أنشأتها]
2. يجب أن تدخل إلى لوحة التحكم

### 5.3 اختبار الوظائف
- ✅ إنشاء عميل جديد
- ✅ إنشاء طلب جديد
- ✅ عرض التقارير
- ✅ تغيير الإعدادات

---

## 🛠 **الخطوة 6: إعدادات إضافية**

### 6.1 إنشاء مستخدمين إضافيين
في Supabase Authentication، أنشئ:

**موظف استقبال:**
- Email: employee@aslanjewels.com
- Password: [كلمة مرور قوية]
- ثم نفذ في SQL Editor:
```sql
UPDATE auth.users 
SET raw_user_meta_data = jsonb_build_object(
    'role', 'employee',
    'name', 'موظف الاستقبال',
    'language', 'ar'
)
WHERE email = 'employee@aslanjewels.com';
```

**صائغ:**
- Email: jeweler@aslanjewels.com
- Password: [كلمة مرور قوية]
- ثم نفذ في SQL Editor:
```sql
UPDATE auth.users 
SET raw_user_meta_data = jsonb_build_object(
    'role', 'jeweler',
    'name', 'الصائغ الأول',
    'language', 'ar'
)
WHERE email = 'jeweler@aslanjewels.com';
```

### 6.2 تخصيص الإعدادات
1. سجل دخول كمدير
2. اذهب إلى **الإعدادات**
3. حدث:
   - معلومات الشركة
   - بيانات الاتصال
   - إعدادات الإشعارات

---

## 🔄 **التحديثات المستقبلية**

### طريقة التحديث:
1. عدل الكود محلياً
2. نفذ `npm run build:prod`
3. ارفع محتويات `dist` الجديدة إلى `public_html`
4. استبدل الملفات القديمة

### النسخ الاحتياطية:
- Supabase يحفظ نسخ احتياطية تلقائية
- يمكنك تصدير البيانات من **Database** > **Backups**

---

## 🆘 **حل المشاكل الشائعة**

### المشكلة: صفحة بيضاء
**الحل:**
1. تحقق من Console في المتصفح (F12)
2. تأكد من صحة متغيرات البيئة
3. تأكد من رفع ملف `.htaccess`

### المشكلة: خطأ في تسجيل الدخول
**الحل:**
1. تحقق من إعدادات Supabase
2. تأكد من إنشاء المستخدم بنجاح
3. تحقق من صحة كلمة المرور

### المشكلة: بطء في التحميل
**الحل:**
1. تحقق من سرعة الإنترنت
2. راجع استخدام قاعدة البيانات في Supabase
3. تحسين الصور والملفات

---

## 📞 **الدعم الفني**

### معلومات مهمة للاحتفاظ بها:
- **Supabase Project URL**: [احفظها]
- **Database Password**: [احفظها]
- **Admin Email**: admin@aslanjewels.com
- **Admin Password**: [احفظها]

### في حالة الحاجة للمساعدة:
1. تحقق من سجلات الأخطاء في المتصفح
2. راجع Supabase Dashboard للأخطاء
3. تأكد من تفعيل SSL بنجاح

---

**🎉 تهانينا! النظام جاهز للاستخدام على https://aslanjewels.com**
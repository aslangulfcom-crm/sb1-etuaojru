# دليل نشر مجوهرات أصلان على Hostinger

## الخطوات المطلوبة:

### 1. إعداد قاعدة البيانات (Supabase)
1. اذهب إلى https://supabase.com
2. أنشئ حساب جديد
3. أنشئ مشروع جديد باسم "aslan-jewelry"
4. احصل على:
   - Project URL
   - Anon Key
   - Service Role Key

### 2. تحديث متغيرات البيئة
1. افتح ملف `.env.production`
2. استبدل القيم التالية:
   ```
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key-here
   ```

### 3. بناء المشروع
```bash
npm install
npm run deploy
```

### 4. رفع الملفات إلى Hostinger
1. اذهب إلى لوحة تحكم Hostinger
2. افتح File Manager
3. اذهب إلى مجلد public_html
4. احذف جميع الملفات الموجودة
5. ارفع جميع محتويات مجلد `dist`
6. ارفع ملف `.htaccess`

### 5. إعداد قاعدة البيانات
1. في Supabase، اذهب إلى SQL Editor
2. نفذ الاستعلامات الموجودة في مجلد `database/`

### 6. إنشاء المستخدم الأول
1. في Supabase Authentication
2. أنشئ مستخدم جديد:
   - Email: admin@aslanjewels.com
   - Password: [كلمة مرور قوية]
3. في SQL Editor، نفذ:
   ```sql
   UPDATE auth.users 
   SET raw_user_meta_data = '{"role": "admin", "name": "مدير النظام"}'
   WHERE email = 'admin@aslanjewels.com';
   ```

### 7. اختبار النظام
1. اذهب إلى https://aslanjewels.com
2. سجل دخول بالحساب الذي أنشأته
3. اختبر جميع الوظائف

## ملاحظات مهمة:
- احتفظ بنسخة احتياطية من قاعدة البيانات
- غير كلمات المرور الافتراضية
- فعل HTTPS من لوحة تحكم Hostinger
- راقب استخدام قاعدة البيانات في Supabase

## الدعم الفني:
في حالة وجود مشاكل، تحقق من:
1. Console في المتصفح للأخطاء
2. Network tab لمشاكل API
3. Supabase Dashboard للأخطاء
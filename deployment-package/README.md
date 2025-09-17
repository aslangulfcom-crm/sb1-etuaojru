# 🚀 حزمة نشر مجوهرات أصلان على Hostinger

## 📦 محتويات الحزمة

```
deployment-package/
├── README.md                    # هذا الملف - دليل التنصيب
├── website-files/               # ملفات الموقع للرفع
│   ├── index.html
│   ├── assets/
│   └── .htaccess
├── database/                    # ملفات قاعدة البيانات
│   ├── 01_create_tables.sql
│   ├── 02_create_policies.sql
│   ├── 03_insert_default_data.sql
│   └── 04_create_users.sql
├── config/                      # ملفات التكوين
│   └── supabase-setup.md
└── guides/                      # أدلة مفصلة
    ├── step-by-step-guide.md
    └── troubleshooting.md
```

## ⚡ البدء السريع (15 دقيقة)

### الخطوة 1: إعداد قاعدة البيانات (5 دقائق)
1. اذهب إلى https://supabase.com
2. أنشئ حساب جديد
3. أنشئ مشروع: "aslan-jewelry"
4. نفذ ملفات SQL من مجلد `database/`

### الخطوة 2: تحديث الإعدادات (2 دقيقة)
1. احصل على مفاتيح Supabase
2. حدث ملف `website-files/assets/config.js`

### الخطوة 3: رفع الملفات (5 دقائق)
1. ادخل File Manager في Hostinger
2. احذف محتويات `public_html`
3. ارفع جميع ملفات `website-files/`

### الخطوة 4: الاختبار (3 دقائق)
1. اذهب إلى https://aslanjewels.com
2. سجل دخول: admin@aslanjewels.com
3. كلمة المرور: AslanAdmin2024!

## 🆘 الدعم
راجع ملف `guides/troubleshooting.md` لحل المشاكل الشائعة.
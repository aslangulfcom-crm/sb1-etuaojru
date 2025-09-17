/*
  # إدراج البيانات الافتراضية

  1. إعدادات النظام الأساسية
  2. بيانات تجريبية للاختبار
  3. أرقام أحجار مستخدمة كمثال
*/

-- إدراج إعدادات النظام الأساسية
INSERT INTO system_settings (key, value, type, category, description) VALUES
('company_name', 'مجوهرات أصلان', 'string', 'general', 'اسم الشركة'),
('company_email', 'info@aslanjewels.com', 'string', 'general', 'البريد الإلكتروني للشركة'),
('company_phone', '+973-1234-5678', 'string', 'general', 'رقم هاتف الشركة'),
('company_address', 'المنامة، مملكة البحرين', 'string', 'general', 'عنوان الشركة'),
('default_currency', 'BHD', 'string', 'general', 'العملة الافتراضية'),
('default_language', 'ar', 'string', 'general', 'اللغة الافتراضية'),
('timezone', 'Asia/Bahrain', 'string', 'general', 'المنطقة الزمنية'),
('date_format', 'dd/mm/yyyy', 'string', 'general', 'تنسيق التاريخ'),
('number_format', 'arabic', 'string', 'general', 'تنسيق الأرقام'),

-- إعدادات الإشعارات
('email_notifications', 'true', 'boolean', 'notifications', 'تفعيل إشعارات البريد الإلكتروني'),
('sms_notifications', 'true', 'boolean', 'notifications', 'تفعيل الإشعارات النصية'),
('whatsapp_notifications', 'false', 'boolean', 'notifications', 'تفعيل إشعارات واتساب'),
('order_status_notifications', 'true', 'boolean', 'notifications', 'إشعارات تغيير حالة الطلب'),
('delivery_notifications', 'true', 'boolean', 'notifications', 'إشعارات التسليم'),
('payment_notifications', 'true', 'boolean', 'notifications', 'إشعارات الدفع'),

-- إعدادات الأمان
('session_timeout', '30', 'number', 'security', 'انتهاء الجلسة بالدقائق'),
('password_expiry', '90', 'number', 'security', 'انتهاء صلاحية كلمة المرور بالأيام'),
('two_factor_auth', 'false', 'boolean', 'security', 'المصادقة الثنائية'),
('max_file_size', '10', 'number', 'system', 'الحد الأقصى لحجم الملف بالميجابايت'),
('backup_frequency', 'daily', 'string', 'system', 'تكرار النسخ الاحتياطي'),

-- إعدادات النظام
('debug_mode', 'false', 'boolean', 'system', 'وضع التطوير'),
('maintenance_mode', 'false', 'boolean', 'system', 'وضع الصيانة'),
('system_version', '1.0.0', 'string', 'system', 'إصدار النظام'),
('last_backup', '', 'string', 'system', 'تاريخ آخر نسخة احتياطية');

-- إدراج بعض العملاء التجريبيين
INSERT INTO clients (name, phone, email, address, notes) VALUES
('فاطمة أحمد محمد', '+973-3612-4567', 'fatima.ahmed@email.com', 'المنامة، حي السيف، شارع الملك فيصل', 'عميلة مميزة، تفضل الذهب عيار 21'),
('محمد علي السعد', '+973-3698-7654', 'mohammed.ali@email.com', 'المحرق، حي الحد، شارع الشيخ عيسى', 'يطلب دائماً تصاميم كلاسيكية'),
('سارة محمود الخالد', '+973-3987-6543', 'sara.mahmoud@email.com', 'الرفاع، حي الرفاع الشرقي، شارع الأمير سلمان', 'تحب المجوهرات المرصعة بالأحجار الكريمة'),
('أحمد خالد الرشيد', '+973-3456-7890', 'ahmed.khalid@email.com', 'عيسى تاون، حي السلام، شارع الوحدة', 'عميل منتظم منذ 3 سنوات'),
('نورا عبدالله القحطاني', '+973-3515-6789', 'nora.abdullah@email.com', 'المدينة المنورة، حي قباء، طريق قباء', 'تفضل الفضة والتصاميم العصرية');

-- إدراج أرقام أحجار مستخدمة كمثال
INSERT INTO used_stones (stone_number) VALUES
('001'), ('002'), ('003'), ('015'), ('027'), ('045'), ('089'), ('156'), ('234'), ('345');

-- إنشاء دالة لتوليد رقم طلب تلقائي
CREATE OR REPLACE FUNCTION generate_order_number()
RETURNS text AS $$
DECLARE
    year_part text;
    sequence_part text;
    next_number integer;
BEGIN
    -- الحصول على السنة الحالية
    year_part := EXTRACT(YEAR FROM CURRENT_DATE)::text;
    
    -- الحصول على آخر رقم طلب لهذا العام
    SELECT COALESCE(MAX(
        CAST(
            SUBSTRING(order_number FROM 'ORD-' || year_part || '-(.*)') AS INTEGER
        )
    ), 0) + 1
    INTO next_number
    FROM orders
    WHERE order_number LIKE 'ORD-' || year_part || '-%';
    
    -- تنسيق الرقم بثلاث خانات
    sequence_part := LPAD(next_number::text, 3, '0');
    
    -- إرجاع رقم الطلب الكامل
    RETURN 'ORD-' || year_part || '-' || sequence_part;
END;
$$ LANGUAGE plpgsql;

-- إنشاء مشغل لتوليد رقم الطلب تلقائياً
CREATE OR REPLACE FUNCTION set_order_number()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.order_number IS NULL OR NEW.order_number = '' THEN
        NEW.order_number := generate_order_number();
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_set_order_number
    BEFORE INSERT ON orders
    FOR EACH ROW
    EXECUTE FUNCTION set_order_number();

-- إنشاء مشغل لحساب الربح تلقائياً
CREATE OR REPLACE FUNCTION calculate_profit()
RETURNS TRIGGER AS $$
BEGIN
    NEW.profit := COALESCE(NEW.total_price, 0) - 
                  (COALESCE(NEW.cost_materials, 0) + 
                   COALESCE(NEW.cost_labor, 0) + 
                   COALESCE(NEW.cost_additional, 0));
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_calculate_profit
    BEFORE INSERT OR UPDATE ON orders
    FOR EACH ROW
    EXECUTE FUNCTION calculate_profit();

-- إنشاء مشغل لإضافة تتبع تلقائي عند تغيير حالة الطلب
CREATE OR REPLACE FUNCTION add_order_timeline()
RETURNS TRIGGER AS $$
BEGIN
    -- إضافة سجل في التتبع عند إنشاء طلب جديد
    IF TG_OP = 'INSERT' THEN
        INSERT INTO order_timeline (order_id, status, user_id, notes)
        VALUES (NEW.id, NEW.status, auth.uid(), 'تم إنشاء الطلب');
        RETURN NEW;
    END IF;
    
    -- إضافة سجل في التتبع عند تغيير الحالة
    IF TG_OP = 'UPDATE' AND OLD.status != NEW.status THEN
        INSERT INTO order_timeline (order_id, status, user_id, notes)
        VALUES (NEW.id, NEW.status, auth.uid(), 'تم تغيير حالة الطلب');
        RETURN NEW;
    END IF;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_add_order_timeline
    AFTER INSERT OR UPDATE ON orders
    FOR EACH ROW
    EXECUTE FUNCTION add_order_timeline();
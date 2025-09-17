/*
  # إنشاء سياسات الأمان (RLS Policies)

  1. سياسات العملاء
    - المدير والموظف: قراءة وكتابة كاملة
    - الصائغ: قراءة فقط للعملاء المرتبطين بطلباته

  2. سياسات الطلبات
    - المدير والموظف: قراءة وكتابة كاملة
    - الصائغ: قراءة وتحديث الطلبات المخصصة له فقط

  3. سياسات الملاحظات والملفات
    - حسب نوع المستخدم ومستوى الرؤية

  4. سياسات الإعدادات
    - المدير فقط: قراءة وكتابة
    - الآخرون: قراءة فقط للإعدادات العامة
*/

-- سياسات جدول العملاء
CREATE POLICY "المدير والموظف يمكنهم رؤية جميع العملاء"
  ON clients FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM auth.users 
      WHERE auth.users.id = auth.uid() 
      AND (
        auth.users.raw_user_meta_data->>'role' = 'admin' OR
        auth.users.raw_user_meta_data->>'role' = 'employee'
      )
    )
  );

CREATE POLICY "الصائغ يمكنه رؤية عملاء طلباته فقط"
  ON clients FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM auth.users 
      WHERE auth.users.id = auth.uid() 
      AND auth.users.raw_user_meta_data->>'role' = 'jeweler'
    ) AND
    EXISTS (
      SELECT 1 FROM orders 
      WHERE orders.client_id = clients.id 
      AND orders.assigned_jeweler_id = auth.uid()
    )
  );

CREATE POLICY "المدير والموظف يمكنهم إضافة عملاء"
  ON clients FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM auth.users 
      WHERE auth.users.id = auth.uid() 
      AND (
        auth.users.raw_user_meta_data->>'role' = 'admin' OR
        auth.users.raw_user_meta_data->>'role' = 'employee'
      )
    )
  );

CREATE POLICY "المدير والموظف يمكنهم تحديث العملاء"
  ON clients FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM auth.users 
      WHERE auth.users.id = auth.uid() 
      AND (
        auth.users.raw_user_meta_data->>'role' = 'admin' OR
        auth.users.raw_user_meta_data->>'role' = 'employee'
      )
    )
  );

-- سياسات جدول الطلبات
CREATE POLICY "المدير والموظف يمكنهم رؤية جميع الطلبات"
  ON orders FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM auth.users 
      WHERE auth.users.id = auth.uid() 
      AND (
        auth.users.raw_user_meta_data->>'role' = 'admin' OR
        auth.users.raw_user_meta_data->>'role' = 'employee'
      )
    )
  );

CREATE POLICY "الصائغ يمكنه رؤية طلباته المخصصة فقط"
  ON orders FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM auth.users 
      WHERE auth.users.id = auth.uid() 
      AND auth.users.raw_user_meta_data->>'role' = 'jeweler'
    ) AND
    assigned_jeweler_id = auth.uid()
  );

CREATE POLICY "المدير والموظف يمكنهم إضافة طلبات"
  ON orders FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM auth.users 
      WHERE auth.users.id = auth.uid() 
      AND (
        auth.users.raw_user_meta_data->>'role' = 'admin' OR
        auth.users.raw_user_meta_data->>'role' = 'employee'
      )
    )
  );

CREATE POLICY "المدير والموظف يمكنهم تحديث جميع الطلبات"
  ON orders FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM auth.users 
      WHERE auth.users.id = auth.uid() 
      AND (
        auth.users.raw_user_meta_data->>'role' = 'admin' OR
        auth.users.raw_user_meta_data->>'role' = 'employee'
      )
    )
  );

CREATE POLICY "الصائغ يمكنه تحديث طلباته المخصصة فقط"
  ON orders FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM auth.users 
      WHERE auth.users.id = auth.uid() 
      AND auth.users.raw_user_meta_data->>'role' = 'jeweler'
    ) AND
    assigned_jeweler_id = auth.uid()
  );

-- سياسات جدول تتبع الطلبات
CREATE POLICY "الجميع يمكنهم رؤية تتبع طلباتهم"
  ON order_timeline FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM orders 
      WHERE orders.id = order_timeline.order_id 
      AND (
        -- المدير والموظف يرون كل شيء
        EXISTS (
          SELECT 1 FROM auth.users 
          WHERE auth.users.id = auth.uid() 
          AND (
            auth.users.raw_user_meta_data->>'role' = 'admin' OR
            auth.users.raw_user_meta_data->>'role' = 'employee'
          )
        ) OR
        -- الصائغ يرى طلباته فقط
        (
          EXISTS (
            SELECT 1 FROM auth.users 
            WHERE auth.users.id = auth.uid() 
            AND auth.users.raw_user_meta_data->>'role' = 'jeweler'
          ) AND
          orders.assigned_jeweler_id = auth.uid()
        )
      )
    )
  );

CREATE POLICY "الجميع يمكنهم إضافة تتبع للطلبات"
  ON order_timeline FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM orders 
      WHERE orders.id = order_timeline.order_id 
      AND (
        -- المدير والموظف يضيفون لأي طلب
        EXISTS (
          SELECT 1 FROM auth.users 
          WHERE auth.users.id = auth.uid() 
          AND (
            auth.users.raw_user_meta_data->>'role' = 'admin' OR
            auth.users.raw_user_meta_data->>'role' = 'employee'
          )
        ) OR
        -- الصائغ يضيف لطلباته فقط
        (
          EXISTS (
            SELECT 1 FROM auth.users 
            WHERE auth.users.id = auth.uid() 
            AND auth.users.raw_user_meta_data->>'role' = 'jeweler'
          ) AND
          orders.assigned_jeweler_id = auth.uid()
        )
      )
    )
  );

-- سياسات جدول الملاحظات
CREATE POLICY "رؤية الملاحظات حسب النوع والصلاحية"
  ON order_notes FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM orders 
      WHERE orders.id = order_notes.order_id 
      AND (
        -- المدير يرى كل الملاحظات
        EXISTS (
          SELECT 1 FROM auth.users 
          WHERE auth.users.id = auth.uid() 
          AND auth.users.raw_user_meta_data->>'role' = 'admin'
        ) OR
        -- الموظف يرى الملاحظات العامة وملاحظاته الداخلية
        (
          EXISTS (
            SELECT 1 FROM auth.users 
            WHERE auth.users.id = auth.uid() 
            AND auth.users.raw_user_meta_data->>'role' = 'employee'
          ) AND
          (order_notes.visibility = 'public' OR order_notes.user_id = auth.uid())
        ) OR
        -- الصائغ يرى الملاحظات العامة لطلباته فقط
        (
          EXISTS (
            SELECT 1 FROM auth.users 
            WHERE auth.users.id = auth.uid() 
            AND auth.users.raw_user_meta_data->>'role' = 'jeweler'
          ) AND
          orders.assigned_jeweler_id = auth.uid() AND
          order_notes.visibility = 'public'
        )
      )
    )
  );

CREATE POLICY "الجميع يمكنهم إضافة ملاحظات"
  ON order_notes FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM orders 
      WHERE orders.id = order_notes.order_id 
      AND (
        -- المدير والموظف يضيفون لأي طلب
        EXISTS (
          SELECT 1 FROM auth.users 
          WHERE auth.users.id = auth.uid() 
          AND (
            auth.users.raw_user_meta_data->>'role' = 'admin' OR
            auth.users.raw_user_meta_data->>'role' = 'employee'
          )
        ) OR
        -- الصائغ يضيف لطلباته فقط
        (
          EXISTS (
            SELECT 1 FROM auth.users 
            WHERE auth.users.id = auth.uid() 
            AND auth.users.raw_user_meta_data->>'role' = 'jeweler'
          ) AND
          orders.assigned_jeweler_id = auth.uid()
        )
      )
    ) AND
    order_notes.user_id = auth.uid()
  );

-- سياسات جدول الملفات
CREATE POLICY "رؤية ملفات الطلبات حسب الصلاحية"
  ON order_files FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM orders 
      WHERE orders.id = order_files.order_id 
      AND (
        -- المدير والموظف يرون جميع الملفات
        EXISTS (
          SELECT 1 FROM auth.users 
          WHERE auth.users.id = auth.uid() 
          AND (
            auth.users.raw_user_meta_data->>'role' = 'admin' OR
            auth.users.raw_user_meta_data->>'role' = 'employee'
          )
        ) OR
        -- الصائغ يرى ملفات طلباته فقط
        (
          EXISTS (
            SELECT 1 FROM auth.users 
            WHERE auth.users.id = auth.uid() 
            AND auth.users.raw_user_meta_data->>'role' = 'jeweler'
          ) AND
          orders.assigned_jeweler_id = auth.uid()
        )
      )
    )
  );

CREATE POLICY "رفع الملفات حسب الصلاحية"
  ON order_files FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM orders 
      WHERE orders.id = order_files.order_id 
      AND (
        -- المدير والموظف يرفعون لأي طلب
        EXISTS (
          SELECT 1 FROM auth.users 
          WHERE auth.users.id = auth.uid() 
          AND (
            auth.users.raw_user_meta_data->>'role' = 'admin' OR
            auth.users.raw_user_meta_data->>'role' = 'employee'
          )
        ) OR
        -- الصائغ يرفع لطلباته فقط
        (
          EXISTS (
            SELECT 1 FROM auth.users 
            WHERE auth.users.id = auth.uid() 
            AND auth.users.raw_user_meta_data->>'role' = 'jeweler'
          ) AND
          orders.assigned_jeweler_id = auth.uid()
        )
      )
    ) AND
    order_files.uploaded_by = auth.uid()
  );

-- سياسات جدول الإشعارات
CREATE POLICY "المدير والموظف يمكنهم رؤية جميع الإشعارات"
  ON notifications FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM auth.users 
      WHERE auth.users.id = auth.uid() 
      AND (
        auth.users.raw_user_meta_data->>'role' = 'admin' OR
        auth.users.raw_user_meta_data->>'role' = 'employee'
      )
    )
  );

CREATE POLICY "المدير والموظف يمكنهم إضافة إشعارات"
  ON notifications FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM auth.users 
      WHERE auth.users.id = auth.uid() 
      AND (
        auth.users.raw_user_meta_data->>'role' = 'admin' OR
        auth.users.raw_user_meta_data->>'role' = 'employee'
      )
    )
  );

-- سياسات جدول إعدادات النظام
CREATE POLICY "المدير يمكنه رؤية جميع الإعدادات"
  ON system_settings FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM auth.users 
      WHERE auth.users.id = auth.uid() 
      AND auth.users.raw_user_meta_data->>'role' = 'admin'
    )
  );

CREATE POLICY "الموظف والصائغ يمكنهم رؤية الإعدادات العامة فقط"
  ON system_settings FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM auth.users 
      WHERE auth.users.id = auth.uid() 
      AND (
        auth.users.raw_user_meta_data->>'role' = 'employee' OR
        auth.users.raw_user_meta_data->>'role' = 'jeweler'
      )
    ) AND
    system_settings.category IN ('general', 'public')
  );

CREATE POLICY "المدير فقط يمكنه تعديل الإعدادات"
  ON system_settings FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM auth.users 
      WHERE auth.users.id = auth.uid() 
      AND auth.users.raw_user_meta_data->>'role' = 'admin'
    )
  );

-- سياسات جدول الأحجار المستخدمة
CREATE POLICY "الجميع يمكنهم رؤية الأحجار المستخدمة"
  ON used_stones FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "المدير والموظف يمكنهم إضافة أحجار مستخدمة"
  ON used_stones FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM auth.users 
      WHERE auth.users.id = auth.uid() 
      AND (
        auth.users.raw_user_meta_data->>'role' = 'admin' OR
        auth.users.raw_user_meta_data->>'role' = 'employee'
      )
    )
  );
// أنواع البيانات الأساسية للنظام

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'employee' | 'jeweler';
  permissions: string[];
  language: 'ar' | 'tr';
  created_at: string;
  updated_at: string;
}

export interface Client {
  id: string;
  name: string;
  phone: string;
  email?: string;
  address?: string;
  notes?: string;
  created_at: string;
}

export interface Order {
  id: string;
  order_number: string;
  client_id: string;
  client: Client;
  product_type: string;
  weight: number;
  material: string;
  size: string;
  description: string;
  status: OrderStatus;
  assigned_jeweler_id?: string;
  assigned_jeweler?: User;
  total_price: number;
  cost_materials: number;
  cost_labor: number;
  cost_additional: number;
  profit: number;
  main_pdf_url?: string;
  delivery_date?: string;
  created_at: string;
  updated_at: string;
}

export type OrderStatus = 
  | 'new'
  | 'pricing'
  | 'awaiting_approval'
  | 'in_progress'
  | 'ready_for_shipping'
  | 'delivered'
  | 'closed';

export interface OrderTimeline {
  id: string;
  order_id: string;
  status: OrderStatus;
  user_id: string;
  user: User;
  notes?: string;
  created_at: string;
}

export interface OrderFile {
  id: string;
  order_id: string;
  file_path: string;
  file_name: string;
  file_type: 'pdf' | 'image' | 'sketch' | 'other';
  uploaded_by: string;
  created_at: string;
}

export interface OrderNote {
  id: string;
  order_id: string;
  user_id: string;
  user: User;
  note: string;
  visibility: 'internal' | 'public';
  created_at: string;
}

export interface Notification {
  id: string;
  order_id: string;
  channel: 'email' | 'sms' | 'whatsapp';
  message: string;
  status: 'pending' | 'sent' | 'failed';
  sent_at?: string;
  created_at: string;
}

export interface SystemSettings {
  id: string;
  key: string;
  value: string;
  type: 'string' | 'number' | 'boolean' | 'json';
  category: string;
  description?: string;
}

export interface DashboardStats {
  totalOrders: number;
  newOrders: number;
  inProgressOrders: number;
  completedOrders: number;
  totalRevenue: number;
  totalProfit: number;
  avgOrderValue: number;
  deliveryOnTime: number;
}
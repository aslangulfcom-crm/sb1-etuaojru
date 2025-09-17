import React from 'react';
import { Clock, AlertCircle, CheckCircle, Package, Truck, XCircle, DollarSign } from 'lucide-react';
import { OrderStatus } from '../../types';

interface OrderStatusBadgeProps {
  status: OrderStatus;
}

const statusConfig = {
  new: {
    label: 'جديد',
    color: 'bg-blue-100 text-blue-800',
    icon: Clock
  },
  pricing: {
    label: 'تحت التسعير',
    color: 'bg-purple-100 text-purple-800',
    icon: DollarSign
  },
  awaiting_approval: {
    label: 'انتظار موافقة',
    color: 'bg-yellow-100 text-yellow-800',
    icon: Clock
  },
  in_progress: {
    label: 'قيد التنفيذ',
    color: 'bg-orange-100 text-orange-800',
    icon: AlertCircle
  },
  ready_for_shipping: {
    label: 'جاهز للشحن',
    color: 'bg-green-100 text-green-800',
    icon: Package
  },
  delivered: {
    label: 'تم التسليم',
    color: 'bg-gray-100 text-gray-800',
    icon: CheckCircle
  },
  closed: {
    label: 'مغلق',
    color: 'bg-red-100 text-red-800',
    icon: XCircle
  }
};

export const OrderStatusBadge: React.FC<OrderStatusBadgeProps> = ({ status }) => {
  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
      <Icon className="w-3 h-3 ml-1" />
      {config.label}
    </span>
  );
};
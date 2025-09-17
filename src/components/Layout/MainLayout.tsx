import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { Dashboard } from '../Dashboard/Dashboard';
import { OrdersList } from '../Orders/OrdersList';
import { OrderDetails } from '../Orders/OrderDetails';
import { OrderForm } from '../Orders/OrderForm';
import { ClientsList } from '../Clients/ClientsList';
import { ReportsList } from '../Reports/ReportsList';
import { CalendarView } from '../Calendar/CalendarView';
import { ShippingList } from '../Shipping/ShippingList';
import { JewelersList } from '../Jewelers/JewelersList';
import { SettingsPage } from '../Settings/SettingsPage';

export const MainLayout: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [showOrderForm, setShowOrderForm] = useState(false);
  const [editingOrder, setEditingOrder] = useState<any>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const renderCurrentPage = () => {
    // إدارة الطلبات مع التنقل
    if (currentPage === 'orders') {
      if (selectedOrderId) {
        return (
          <OrderDetails 
            orderId={selectedOrderId} 
            onBack={() => setSelectedOrderId(null)} 
          />
        );
      }
      if (showOrderForm) {
        return (
          <OrderForm 
            onBack={() => {
              setShowOrderForm(false);
              setEditingOrder(null);
            }}
            onSave={(orderData) => {
              console.log('حفظ الطلب:', orderData);
              setShowOrderForm(false);
              setEditingOrder(null);
            }}
            editingOrder={editingOrder}
          />
        );
      }
      return (
        <OrdersList 
          onViewOrder={(orderId) => setSelectedOrderId(orderId)}
          onCreateOrder={() => setShowOrderForm(true)}
          onEditOrder={(order) => {
            setEditingOrder(order);
            setShowOrderForm(true);
          }}
        />
      );
    }

    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'clients':
        return <ClientsList />;
      case 'reports':
        return <ReportsList />;
      case 'calendar':
        return <CalendarView />;
      case 'shipping':
        return <ShippingList />;
      case 'jewelers':
        return <JewelersList />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* الشريط الجانبي */}
      {isSidebarOpen && (
        <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      )}
      
      {/* المحتوى الرئيسي */}
      <div className="transition-all duration-300" style={{ marginRight: isSidebarOpen ? '256px' : '0' }}>
        <Header onMenuToggle={toggleSidebar} isSidebarOpen={isSidebarOpen} />
        
        {/* منطقة المحتوى */}
        <main className="p-6">
          {renderCurrentPage()}
        </main>
      </div>
      
      {/* طبقة تراكب للشاشات الصغيرة */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={toggleSidebar}
        />
      )}
    </div>
  );
};
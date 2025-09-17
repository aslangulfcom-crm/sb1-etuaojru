import { useState, useEffect, createContext, useContext } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const useAuthProvider = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // محاكاة فحص المصادقة من localStorage
    const checkAuth = async () => {
      try {
        const storedUser = localStorage.getItem('aslan_user');
        if (storedUser) {
          setUser(JSON.parse(storedUser));
        }
      } catch (error) {
        console.error('Error checking auth:', error);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      // محاكاة تسجيل دخول - في التطبيق الحقيقي، هنا سيكون API call
      if (email === 'admin@aslan.com' && password === 'admin123') {
        const adminUser: User = {
          id: '1',
          name: 'مدير النظام',
          email: 'admin@aslan.com',
          role: 'admin',
          permissions: ['all'],
          language: 'ar',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };
        setUser(adminUser);
        localStorage.setItem('aslan_user', JSON.stringify(adminUser));
      } else if (email === 'employee@aslan.com' && password === 'emp123') {
        const employeeUser: User = {
          id: '2',
          name: 'موظف الاستقبال',
          email: 'employee@aslan.com',
          role: 'employee',
          permissions: ['create_order', 'edit_order', 'view_orders'],
          language: 'ar',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };
        setUser(employeeUser);
        localStorage.setItem('aslan_user', JSON.stringify(employeeUser));
      } else if (email === 'jeweler@aslan.com' && password === 'jew123') {
        const jewelerUser: User = {
          id: '3',
          name: 'الصائغ الأول',
          email: 'jeweler@aslan.com',
          role: 'jeweler',
          permissions: ['view_assigned_orders', 'update_order_status', 'add_notes'],
          language: 'ar',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };
        setUser(jewelerUser);
        localStorage.setItem('aslan_user', JSON.stringify(jewelerUser));
      } else {
        throw new Error('بيانات تسجيل الدخول غير صحيحة');
      }
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('aslan_user');
  };

  return {
    user,
    login,
    logout,
    isLoading,
  };
};

export { AuthContext };
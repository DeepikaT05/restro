import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LoginPage } from './pages/LoginPage';
import { CustomerHomePage } from './pages/customer/CustomerHome';
import { CartPage } from './pages/customer/CartPage';
import { OrderConfirmationPage } from './pages/customer/OrderConfirmationPage';
import { OrderHistoryPage } from './pages/customer/OrderHistoryPage';
import { ProfilePage } from './pages/customer/ProfilePage';
import { AboutPage } from './pages/customer/AboutPage';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdminOrdersPage } from './pages/admin/AdminOrdersPage';
import { AdminMenuPage } from './pages/admin/AdminMenuPage';
import { AdminInventoryPage } from './pages/admin/AdminInventoryPage';
import { AdminAnalyticsPage } from './pages/admin/AdminAnalyticsPage';

// Protected Route Component
interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredType?: 'customer' | 'admin';
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, requiredType }) => {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (requiredType && user?.type !== requiredType) {
    return <Navigate to={user?.type === 'admin' ? '/admin/dashboard' : '/customer/home'} replace />;
  }

  return <>{children}</>;
};

function AppContent() {
  const { isAuthenticated, user } = useAuth();

  // Redirect authenticated users from login page
  if (isAuthenticated && window.location.pathname === '/login') {
    if (user?.type === 'admin') {
      return <Navigate to="/admin/dashboard" replace />;
    } else {
      return <Navigate to="/customer/home" replace />;
    }
  }

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/customer/home" element={<CustomerHomePage />} />
      <Route path="/customer/about" element={<AboutPage />} />
      <Route
        path="/customer/cart"
        element={
          <ProtectedRoute requiredType="customer">
            <CartPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/customer/order-confirmation"
        element={
          <ProtectedRoute requiredType="customer">
            <OrderConfirmationPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/customer/orders"
        element={
          <ProtectedRoute requiredType="customer">
            <OrderHistoryPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/customer/profile"
        element={
          <ProtectedRoute requiredType="customer">
            <ProfilePage />
          </ProtectedRoute>
        }
      />
      <Route path="/customer/*" element={<Navigate to="/customer/home" replace />} />

      {/* Admin Routes */}
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute requiredType="admin">
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/orders"
        element={
          <ProtectedRoute requiredType="admin">
            <AdminOrdersPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/menu"
        element={
          <ProtectedRoute requiredType="admin">
            <AdminMenuPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/inventory"
        element={
          <ProtectedRoute requiredType="admin">
            <AdminInventoryPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/analytics"
        element={
          <ProtectedRoute requiredType="admin">
            <AdminAnalyticsPage />
          </ProtectedRoute>
        }
      />
      <Route path="/admin/*" element={<Navigate to="/admin/dashboard" replace />} />

      {/* Default Route */}
      <Route path="/" element={<Navigate to={isAuthenticated ? (user?.type === 'admin' ? '/admin/dashboard' : '/customer/home') : '/customer/home'} replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
}

export default App;

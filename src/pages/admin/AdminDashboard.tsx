import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { LogOut, BarChart3, UtensilsCrossed, Users, ShoppingCart, AlertCircle } from 'lucide-react';
import { initialOrders, menuItems, tables } from '../../data/dummyData';

export const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [orders] = useState(initialOrders);

  const todayOrders = orders.filter(
    (o) => new Date(o.createdAt).toDateString() === new Date().toDateString()
  );
  const pendingOrders = orders.filter((o) => o.status === 'pending' || o.status === 'confirmed');
  const activeTables = tables.filter((t) => t.occupied);

  const totalRevenue = todayOrders.reduce((sum, o) => sum + o.total, 0);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleNavigation = (path: string) => {
    navigate(path);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-gradient-to-r from-green-600 to-green-700 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
            <h1 className="text-3xl font-bold">🌿 Green Restro - Admin Panel</h1>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg transition"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Today's Revenue */}
          <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-gray-600 text-sm">Today's Revenue</p>
                <p className="text-3xl font-bold text-gray-800">₹{totalRevenue.toFixed(0)}</p>
              </div>
              <div className="bg-green-100 p-3 rounded-lg">
                <ShoppingCart className="w-6 h-6 text-green-600" />
              </div>
            </div>
            <p className="text-xs text-gray-500">{todayOrders.length} orders today</p>
          </div>

          {/* Today's Orders */}
          <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-gray-600 text-sm">Today's Orders</p>
                <p className="text-3xl font-bold text-gray-800">{todayOrders.length}</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-lg">
                <ShoppingCart className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <p className="text-xs text-gray-500">Average: ₹{todayOrders.length > 0 ? (totalRevenue / todayOrders.length).toFixed(0) : 0}</p>
          </div>

          {/* Pending Orders */}
          <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-gray-600 text-sm">Pending Orders</p>
                <p className="text-3xl font-bold text-yellow-600">{pendingOrders.length}</p>
              </div>
              <div className="bg-yellow-100 p-3 rounded-lg">
                <AlertCircle className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
            <p className="text-xs text-gray-500">Needs attention</p>
          </div>

          {/* Active Tables */}
          <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-gray-600 text-sm">Active Tables</p>
                <p className="text-3xl font-bold text-purple-600">{activeTables.length}/{tables.length}</p>
              </div>
              <div className="bg-purple-100 p-3 rounded-lg">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
            </div>
            <p className="text-xs text-gray-500">Occupancy: {(((activeTables.length / tables.length) * 100).toFixed(0))}%</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <button
            onClick={() => handleNavigation('/admin/orders')}
            className="bg-white rounded-lg shadow p-6 hover:shadow-lg hover:bg-green-50 transition text-center"
          >
            <ShoppingCart className="w-12 h-12 text-orange-500 mx-auto mb-2" />
            <p className="font-bold text-gray-800">Manage Orders</p>
            <p className="text-sm text-gray-600 mt-1">View & update orders</p>
          </button>

          <button
            onClick={() => handleNavigation('/admin/menu')}
            className="bg-white rounded-lg shadow p-6 hover:shadow-lg hover:bg-green-50 transition text-center"
          >
            <UtensilsCrossed className="w-12 h-12 text-green-500 mx-auto mb-2" />
            <p className="font-bold text-gray-800">Menu Management</p>
            <p className="text-sm text-gray-600 mt-1">Add/edit menu items</p>
          </button>

          <button
            onClick={() => handleNavigation('/admin/inventory')}
            className="bg-white rounded-lg shadow p-6 hover:shadow-lg hover:bg-green-50 transition text-center"
          >
            <AlertCircle className="w-12 h-12 text-green-500 mx-auto mb-2" />
            <p className="font-bold text-gray-800">Inventory</p>
            <p className="text-sm text-gray-600 mt-1">Stock management</p>
          </button>

          <button
            onClick={() => handleNavigation('/admin/analytics')}
            className="bg-white rounded-lg shadow p-6 hover:shadow-lg hover:bg-orange-50 transition text-center"
          >
            <BarChart3 className="w-12 h-12 text-orange-500 mx-auto mb-2" />
            <p className="font-bold text-gray-800">Analytics</p>
            <p className="text-sm text-gray-600 mt-1">View reports</p>
          </button>
        </div>

        {/* Recent Orders */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-800">Recent Orders</h2>
            <button
              onClick={() => handleNavigation('/admin/orders')}
              className="text-orange-600 hover:text-orange-700 font-semibold"
            >
              View All →
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2 px-4 font-semibold text-gray-700">Order ID</th>
                  <th className="text-left py-2 px-4 font-semibold text-gray-700">Customer</th>
                  <th className="text-left py-2 px-4 font-semibold text-gray-700">Table</th>
                  <th className="text-left py-2 px-4 font-semibold text-gray-700">Items</th>
                  <th className="text-left py-2 px-4 font-semibold text-gray-700">Total</th>
                  <th className="text-left py-2 px-4 font-semibold text-gray-700">Status</th>
                  <th className="text-left py-2 px-4 font-semibold text-gray-700">Action</th>
                </tr>
              </thead>
              <tbody>
                {orders.slice(0, 5).map((order) => (
                  <tr key={order.id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4 font-semibold text-gray-800">{order.id}</td>
                    <td className="py-3 px-4 text-gray-700">{order.customer}</td>
                    <td className="py-3 px-4 text-gray-700">{order.table}</td>
                    <td className="py-3 px-4 text-gray-700 text-sm">{order.items.length} items</td>
                    <td className="py-3 px-4 font-semibold text-orange-600">₹{order.total}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`text-xs font-bold px-3 py-1 rounded ${
                          order.status === 'pending'
                            ? 'bg-yellow-100 text-yellow-800'
                            : order.status === 'preparing'
                              ? 'bg-blue-100 text-blue-800'
                              : order.status === 'ready'
                                ? 'bg-green-100 text-green-800'
                                : 'bg-gray-100 text-gray-800'
                        }`}
                      >
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => handleNavigation('/admin/orders')}
                        className="text-orange-600 hover:text-orange-700 font-semibold text-sm"
                      >
                        Edit
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Low Stock Items */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Low Stock Menu Items</h2>
          <div className="space-y-2">
            {menuItems.slice(0, 3).map((item) => (
              <div key={item.id} className="flex justify-between items-center p-3 bg-orange-50 rounded">
                <div>
                  <p className="font-semibold text-gray-800">{item.name}</p>
                  <p className="text-sm text-gray-600">₹{item.price}</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-gray-600">Status</p>
                  <span className="text-xs font-bold text-green-600">Available</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Edit2, Trash2 } from 'lucide-react';
import { initialOrders } from '../../data/dummyData';

const statusOptions = ['pending', 'confirmed', 'preparing', 'ready', 'served', 'paid'];

export const AdminOrdersPage: React.FC = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState(initialOrders);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<string | null>(null);

  const selectedOrder = orders.find((o) => o.id === selectedOrderId);
  const filteredOrders = filterStatus ? orders.filter((o) => o.status === filterStatus) : orders;

  const handleStatusChange = (orderId: string, newStatus: string) => {
    setOrders((prevOrders) =>
      prevOrders.map((order) =>
        order.id === orderId ? { ...order, status: newStatus as any } : order
      )
    );
  };

  const handleDeleteOrder = (orderId: string) => {
    if (confirm('Are you sure you want to delete this order?')) {
      setOrders((prevOrders) => prevOrders.filter((o) => o.id !== orderId));
      setSelectedOrderId(null);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'confirmed':
        return 'bg-blue-100 text-blue-800';
      case 'preparing':
        return 'bg-purple-100 text-purple-800';
      case 'ready':
        return 'bg-green-100 text-green-800';
      case 'served':
        return 'bg-green-200 text-green-900';
      case 'paid':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-gradient-to-r from-green-600 to-green-700 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-6 flex items-center gap-4">
          <button onClick={() => navigate('/admin/dashboard')} className="hover:bg-green-700 p-2 rounded">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-2xl font-bold">📋 Order Management</h1>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Orders List */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow p-4 mb-4">
              <h3 className="font-bold text-gray-800 mb-3">Filter by Status</h3>
              <button
                onClick={() => setFilterStatus(null)}
                className={`w-full text-left p-2 mb-2 rounded transition ${
                  !filterStatus ? 'bg-orange-500 text-white' : 'bg-gray-100 hover:bg-gray-200'
                }`}
              >
                All Orders ({orders.length})
              </button>
              {statusOptions.map((status) => {
                const count = orders.filter((o) => o.status === status).length;
                return (
                  <button
                    key={status}
                    onClick={() => setFilterStatus(status)}
                    className={`w-full text-left p-2 mb-2 rounded transition ${
                      filterStatus === status ? 'bg-orange-500 text-white' : 'bg-gray-100 hover:bg-gray-200'
                    }`}
                  >
                    {status.charAt(0).toUpperCase() + status.slice(1)} ({count})
                  </button>
                );
              })}
            </div>

            <div className="space-y-2 max-h-96 overflow-y-auto">
              {filteredOrders.map((order) => (
                <button
                  key={order.id}
                  onClick={() => setSelectedOrderId(order.id)}
                  className={`w-full text-left p-4 rounded-lg transition ${
                    selectedOrderId === order.id
                      ? 'bg-orange-500 text-white shadow-lg'
                      : 'bg-white hover:shadow-lg border border-gray-200'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-bold">{order.id}</span>
                    <span className={`text-xs px-2 py-1 rounded ${
                      selectedOrderId === order.id ? 'bg-orange-600' : getStatusColor(order.status)
                    }`}>
                      {order.status.toUpperCase()}
                    </span>
                  </div>
                  <p className={`text-sm ${selectedOrderId === order.id ? 'text-orange-100' : 'text-gray-600'}`}>
                    {order.customer} - Table {order.table}
                  </p>
                  <p className={`text-sm font-semibold ${selectedOrderId === order.id ? 'text-white' : 'text-orange-600'}`}>
                    ₹{order.total}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Order Details */}
          <div className="lg:col-span-2">
            {selectedOrder ? (
              <div className="bg-white rounded-lg shadow-lg p-6">
                {/* Header */}
                <div className="mb-6 pb-6 border-b">
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-gray-600 text-sm">Order ID</p>
                      <p className="text-lg font-bold text-gray-800">{selectedOrder.id}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm">Customer</p>
                      <p className="text-lg font-bold text-gray-800">{selectedOrder.customer}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm">Table</p>
                      <p className="text-lg font-bold text-orange-600">Table {selectedOrder.table}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm">Time</p>
                      <p className="text-lg font-bold text-gray-800">{selectedOrder.date}</p>
                    </div>
                  </div>
                </div>

                {/* Status Update */}
                <div className="mb-6 pb-6 border-b">
                  <h3 className="font-bold text-gray-800 mb-3">Order Status</h3>
                  <div className="grid grid-cols-3 gap-2">
                    {statusOptions.map((status) => (
                      <button
                        key={status}
                        onClick={() => handleStatusChange(selectedOrder.id, status)}
                        className={`py-2 px-3 rounded font-semibold text-sm transition ${
                          selectedOrder.status === status
                            ? 'bg-orange-500 text-white'
                            : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
                        }`}
                      >
                        {status.charAt(0).toUpperCase() + status.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Order Items */}
                <div className="mb-6 pb-6 border-b">
                  <h3 className="font-bold text-gray-800 mb-4">Order Items</h3>
                  <div className="space-y-3">
                    {selectedOrder.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center py-2 border-b">
                        <div>
                          <p className="font-semibold text-gray-800">{item.itemName}</p>
                          <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                        </div>
                        <p className="font-semibold text-gray-800">₹{(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Special Instructions */}
                {selectedOrder.specialInstructions && (
                  <div className="mb-6 pb-6 border-b">
                    <h3 className="font-bold text-gray-800 mb-2">Special Instructions</h3>
                    <p className="text-gray-700 text-sm bg-yellow-50 p-3 rounded">
                      {selectedOrder.specialInstructions}
                    </p>
                  </div>
                )}

                {/* Total */}
                <div className="mb-6 pb-6 border-b flex justify-between items-center">
                  <p className="text-lg font-bold text-gray-800">Total Amount</p>
                  <p className="text-2xl font-bold text-orange-600">₹{selectedOrder.total.toFixed(2)}</p>
                </div>

                {/* Actions */}
                <div className="grid grid-cols-2 gap-3">
                  <button className="flex items-center justify-center gap-2 bg-orange-500 text-white py-2 px-4 rounded-lg font-bold hover:bg-orange-600 transition">
                    <Edit2 className="w-4 h-4" />
                    Edit Order
                  </button>
                  <button
                    onClick={() => handleDeleteOrder(selectedOrder.id)}
                    className="flex items-center justify-center gap-2 bg-red-500 text-white py-2 px-4 rounded-lg font-bold hover:bg-red-600 transition"
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-lg p-12 text-center">
                <p className="text-gray-600">Select an order to view details</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

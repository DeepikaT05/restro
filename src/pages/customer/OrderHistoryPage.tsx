import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, CheckCircle } from 'lucide-react';
import { initialOrders } from '../../data/dummyData';

export const OrderHistoryPage: React.FC = () => {
  const navigate = useNavigate();
  const [orders] = useState(initialOrders);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  const selectedOrder = orders.find((o) => o.id === selectedOrderId);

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

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-4 h-4" />;
      case 'ready':
      case 'served':
      case 'paid':
        return <CheckCircle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-green-50">
      {/* Header */}
      <header className="bg-green-500 text-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-4">
          <button onClick={() => navigate('/customer/home')} className="hover:bg-green-600 p-2 rounded">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-2xl font-bold">📋 My Orders</h1>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        {orders.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <p className="text-2xl mb-4">📋</p>
            <p className="text-gray-600 text-lg">No orders yet</p>
            <button
              onClick={() => navigate('/customer/home')}
              className="mt-4 bg-orange-500 text-white px-6 py-2 rounded hover:bg-orange-600 transition"
            >
              Place an Order
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Orders List */}
            <div className="lg:col-span-1 space-y-3">
              <h2 className="font-bold text-gray-800 mb-4">All Orders ({orders.length})</h2>
              {orders.map((order) => (
                <button
                  key={order.id}
                  onClick={() => setSelectedOrderId(order.id)}
                  className={`w-full text-left p-4 rounded-lg transition ${
                    selectedOrderId === order.id
                      ? 'bg-green-500 text-white shadow-lg'
                      : 'bg-white hover:shadow-lg'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-bold">{order.id}</span>
                    <span className={`text-xs px-2 py-1 rounded flex items-center gap-1 ${getStatusColor(order.status)}`}>
                      {getStatusIcon(order.status)}
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                  </div>
                  <p className={`text-sm ${selectedOrderId === order.id ? 'text-orange-100' : 'text-gray-600'}`}>
                    Table {order.table}
                  </p>
                  <p className={`text-sm font-semibold ${selectedOrderId === order.id ? 'text-white' : 'text-orange-600'}`}>
                    ₹{order.total}
                  </p>
                </button>
              ))}
            </div>

            {/* Order Details */}
            <div className="lg:col-span-2">
              {selectedOrder ? (
                <div className="bg-white rounded-lg shadow-lg p-6">
                  {/* Header */}
                  <div className="mb-6 pb-6 border-b">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-gray-600 text-sm">Order ID</p>
                        <p className="text-lg font-bold text-gray-800">{selectedOrder.id}</p>
                      </div>
                      <div>
                        <p className="text-gray-600 text-sm">Table</p>
                        <p className="text-lg font-bold text-orange-600">Table {selectedOrder.table}</p>
                      </div>
                      <div>
                        <p className="text-gray-600 text-sm">Status</p>
                        <span className={`inline-block text-sm font-bold px-3 py-1 rounded ${getStatusColor(selectedOrder.status)}`}>
                          {selectedOrder.status.charAt(0).toUpperCase() + selectedOrder.status.slice(1)}
                        </span>
                      </div>
                      <div>
                        <p className="text-gray-600 text-sm">Date & Time</p>
                        <p className="text-sm font-semibold text-gray-800">{selectedOrder.date}</p>
                      </div>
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
                      <p className="text-gray-700 text-sm">{selectedOrder.specialInstructions}</p>
                    </div>
                  )}

                  {/* Total */}
                  <div className="flex justify-between items-center">
                    <p className="text-lg font-bold text-gray-800">Total</p>
                    <p className="text-2xl font-bold text-orange-600">₹{selectedOrder.total.toFixed(2)}</p>
                  </div>

                  {/* Actions */}
                  <div className="mt-6 space-y-3">
                    <button className="w-full bg-orange-500 text-white py-2 px-4 rounded font-bold hover:bg-orange-600 transition">
                      Reorder
                    </button>
                    {selectedOrder.status === 'served' && (
                      <button className="w-full bg-green-500 text-white py-2 px-4 rounded font-bold hover:bg-green-600 transition">
                        Request Bill
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-lg shadow-lg p-12 text-center">
                  <p className="text-gray-600">Select an order to view details</p>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

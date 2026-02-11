import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Clock, ArrowLeft } from 'lucide-react';

interface Order {
  id: string;
  customer: string;
  items: any[];
  table: number;
  status: string;
  total: number;
  createdAt: string;
}

export const OrderConfirmationPage: React.FC = () => {
  const navigate = useNavigate();
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    const savedOrder = localStorage.getItem('lastOrder');
    if (savedOrder) {
      setOrder(JSON.parse(savedOrder));
    }
  }, []);

  if (!order) {
    return (
      <div className="min-h-screen bg-orange-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-lg p-8 text-center max-w-md">
          <p className="text-gray-600">No order found</p>
          <button
            onClick={() => navigate('/customer/home')}
            className="mt-4 bg-orange-500 text-white px-6 py-2 rounded hover:bg-orange-600 transition"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-orange-50">
      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Success Message */}
        <div className="text-center mb-8">
          <div className="mb-4">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Order Confirmed!</h1>
          <p className="text-gray-600">Your order has been placed successfully</p>
        </div>

        {/* Order Details */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="mb-6 pb-6 border-b">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-gray-600 text-sm">Order ID</p>
                <p className="text-lg font-bold text-gray-800">{order.id}</p>
              </div>
              <div>
                <p className="text-gray-600 text-sm">Table Number</p>
                <p className="text-lg font-bold text-orange-600">Table {order.table}</p>
              </div>
            </div>
          </div>

          {/* Order Items */}
          <div className="mb-6 pb-6 border-b">
            <h3 className="font-bold text-gray-800 mb-4">Order Items</h3>
            <div className="space-y-3">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center py-2">
                  <div>
                    <p className="font-semibold text-gray-800">{item.itemName}</p>
                    <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                  </div>
                  <p className="font-semibold text-gray-800">₹{(item.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Total */}
          <div className="mb-6 pb-6 border-b">
            <div className="flex justify-between items-center">
              <p className="text-lg font-bold text-gray-800">Total Amount</p>
              <p className="text-2xl font-bold text-orange-600">₹{order.total.toFixed(2)}</p>
            </div>
          </div>

          {/* Status */}
          <div className="flex items-center gap-4 bg-blue-50 p-4 rounded-lg">
            <Clock className="w-6 h-6 text-blue-600" />
            <div>
              <p className="font-semibold text-gray-800">
                Status: <span className="text-blue-600">Pending</span>
              </p>
              <p className="text-sm text-gray-600">Your order is being confirmed by the restaurant</p>
            </div>
          </div>
        </div>

        {/* Track Order Box */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h3 className="font-bold text-gray-800 mb-3">What's Next?</h3>
          <div className="space-y-3">
            <div className="flex gap-4">
              <div className="bg-orange-100 text-orange-600 rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0 font-bold">1</div>
              <div>
                <p className="font-semibold text-gray-800">Confirm Order</p>
                <p className="text-sm text-gray-600">Restaurant will confirm your order</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="bg-orange-100 text-orange-600 rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0 font-bold">2</div>
              <div>
                <p className="font-semibold text-gray-800">Preparing Food</p>
                <p className="text-sm text-gray-600">Your food is being prepared in the kitchen</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="bg-orange-100 text-orange-600 rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0 font-bold">3</div>
              <div>
                <p className="font-semibold text-gray-800">Ready to Serve</p>
                <p className="text-sm text-gray-600">Food is ready and will be served to your table</p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={() => navigate('/customer/orders')}
            className="w-full bg-orange-500 text-white py-3 rounded-lg font-bold hover:bg-orange-600 transition"
          >
            Track Order
          </button>
          <button
            onClick={() => navigate('/customer/home')}
            className="w-full flex items-center justify-center gap-2 bg-white text-orange-500 border-2 border-orange-500 py-3 rounded-lg font-bold hover:bg-orange-50 transition"
          >
            <ArrowLeft className="w-5 h-5" />
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};

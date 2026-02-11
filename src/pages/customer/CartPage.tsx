import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Trash2, Plus, Minus } from 'lucide-react';
import { tables } from '../../data/dummyData';
import { useAuth } from '../../context/AuthContext';

interface CartItem {
  itemId: string;
  quantity: number;
  itemName: string;
  price: number;
}

export const CartPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [selectedTable, setSelectedTable] = useState<number | null>(null);
  const [couponCode, setCouponCode] = useState('');
  const [pointsToUse, setPointsToUse] = useState(0);
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [specialInstructions, setSpecialInstructions] = useState('');

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const gst = Math.round(subtotal * 0.05 * 100) / 100;
  const couponDiscount = appliedCoupon ? Math.round(subtotal * 0.1 * 100) / 100 : 0;
  const pointsDiscount = (pointsToUse * 0.5) / 100; // 1 point = 0.5 paisa
  const total = subtotal + gst - couponDiscount - pointsDiscount;

  const handleQuantityChange = (itemId: string, delta: number) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.itemId === itemId ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (itemId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.itemId !== itemId));
  };

  const handleApplyCoupon = () => {
    if (couponCode.toLowerCase() === 'save10') {
      setAppliedCoupon(couponCode);
      setCouponCode('');
    } else {
      alert('Invalid coupon code. Try: SAVE10');
    }
  };

  const handlePlaceOrder = () => {
    if (!selectedTable) {
      alert('Please select a table');
      return;
    }
    if (cart.length === 0) {
      alert('Your cart is empty');
      return;
    }

    const order = {
      id:  `ORD${Date.now()}`,
      customer: user?.name || 'Guest',
      items: cart,
      table: selectedTable,
      status: 'pending',
      total: Math.round(total * 100) / 100,
      specialInstructions,
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem('lastOrder', JSON.stringify(order));
    setCart([]);
    navigate('/customer/order-confirmation');
  };

  return (
    <div className="min-h-screen bg-green-50">
      {/* Header */}
      <header className="bg-green-500 text-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-4">
          <button onClick={() => navigate('/customer/home')} className="hover:bg-green-600 p-2 rounded">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-2xl font-bold">🛒 Shopping Cart</h1>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            {cart.length === 0 ? (
              <div className="bg-white rounded-lg shadow p-8 text-center">
                <p className="text-2xl mb-4">🛒</p>
                <p className="text-gray-600 text-lg">Your cart is empty</p>
                <button
                  onClick={() => navigate('/customer/home')}
                  className="mt-4 bg-orange-500 text-white px-6 py-2 rounded hover:bg-orange-600 transition"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {cart.map((item) => (
                  <div key={item.itemId} className="bg-white rounded-lg shadow p-4">
                    <div className="flex justify-between items-start gap-4">
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-800">{item.itemName}</h3>
                        <p className="text-orange-600 font-semibold">₹{item.price}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleQuantityChange(item.itemId, -1)}
                          className="bg-gray-200 p-2 rounded hover:bg-gray-300"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-8 text-center font-bold">{item.quantity}</span>
                        <button
                          onClick={() => handleQuantityChange(item.itemId, 1)}
                          className="bg-gray-200 p-2 rounded hover:bg-gray-300"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleRemoveItem(item.itemId)}
                          className="bg-red-100 text-red-600 p-2 rounded hover:bg-red-200 ml-2"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm mt-2">
                      Subtotal: ₹{(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Order Summary */}
          {cart.length > 0 && (
            <div className="space-y-4">
              {/* Table Selection */}
              <div className="bg-white rounded-lg shadow p-4">
                <h3 className="font-bold text-gray-800 mb-3">Select Table</h3>
                <div className="grid grid-cols-3 gap-2 max-h-48 overflow-y-auto">
                  {tables.map((table) => (
                    <button
                      key={table.id}
                      onClick={() => setSelectedTable(table.id)}
                      disabled={table.occupied}
                      className={`p-3 rounded font-semibold text-sm transition ${
                        selectedTable === table.id
                          ? 'bg-orange-500 text-white'
                          : table.occupied
                            ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                            : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
                      }`}
                    >
                      T{table.id}
                    </button>
                  ))}
                </div>
                {selectedTable && (
                  <p className="text-sm text-green-600 mt-2">✓ Table {selectedTable} selected</p>
                )}
              </div>

              {/* Special Instructions */}
              <div className="bg-white rounded-lg shadow p-4">
                <h3 className="font-bold text-gray-800 mb-3">Special Instructions</h3>
                <textarea
                  value={specialInstructions}
                  onChange={(e) => setSpecialInstructions(e.target.value)}
                  placeholder="E.g., Low spice, extra chutney..."
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-orange-500"
                  rows={3}
                />
              </div>

              {/* Coupon Code */}
              <div className="bg-white rounded-lg shadow p-4">
                <h3 className="font-bold text-gray-800 mb-3">Coupon Code</h3>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="SAVE10"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                  <button
                    onClick={handleApplyCoupon}
                    className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition"
                  >
                    Apply
                  </button>
                </div>
                {appliedCoupon && (
                  <p className="text-sm text-green-600 mt-2">✓ Coupon applied: {appliedCoupon}</p>
                )}
              </div>

              {/* Loyalty Points */}
              <div className="bg-white rounded-lg shadow p-4">
                <h3 className="font-bold text-gray-800 mb-3">Use Loyalty Points</h3>
                <div className="flex items-center gap-2">
                  <input
                    type="range"
                    min="0"
                    max={user?.loyaltyPoints || 0}
                    value={pointsToUse}
                    onChange={(e) => setPointsToUse(Number(e.target.value))}
                    className="flex-1"
                  />
                  <span className="font-bold text-orange-600">{pointsToUse} pts</span>
                </div>
                <p className="text-xs text-gray-600 mt-2">
                  Available: {user?.loyaltyPoints || 0} points
                </p>
              </div>

              {/* Order Summary */}
              <div className="bg-white rounded-lg shadow p-4">
                <h3 className="font-bold text-gray-800 mb-3">Order Summary</h3>
                <div className="space-y-2 text-sm mb-3">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span>₹{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>GST (5%):</span>
                    <span>₹{gst.toFixed(2)}</span>
                  </div>
                  {appliedCoupon && (
                    <div className="flex justify-between text-green-600">
                      <span>Coupon Discount:</span>
                      <span>-₹{couponDiscount.toFixed(2)}</span>
                    </div>
                  )}
                  {pointsToUse > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Points Discount:</span>
                      <span>-₹{pointsDiscount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="border-t pt-2 flex justify-between font-bold text-lg">
                    <span>Total:</span>
                    <span className="text-orange-600">₹{Math.max(0, total).toFixed(2)}</span>
                  </div>
                </div>
                <button
                  onClick={handlePlaceOrder}
                  className="w-full bg-green-500 text-white py-3 rounded font-bold hover:bg-green-600 transition"
                >
                  Place Order
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

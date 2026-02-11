import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Phone, Eye, EyeOff, AlertCircle } from 'lucide-react';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [isAdmin, setIsAdmin] = useState(false);
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'phone' | 'otp' | 'admin'>('phone');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAdminToggle = () => {
    setIsAdmin(!isAdmin);
    setStep('admin');
    setError('');
    setPhone('');
    setPassword('');
  };

  const handleCustomerLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (step === 'phone') {
      if (!phone || phone.length < 10) {
        setError('Enter a valid 10-digit phone number');
        return;
      }
      setLoading(true);
      // Simulate OTP sending
      setTimeout(() => {
        setLoading(false);
        setStep('otp');
        // Demo OTP: 123456
      }, 1500);
    } else if (step === 'otp') {
      if (otp !== '123456') {
        setError('Invalid OTP. Use 123456 for demo');
        return;
      }
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        login({
          phone,
          type: 'customer',
          name: 'Valued Customer',
          email: `customer${phone}@chettasdosa.com`,
          loyaltyPoints: Math.floor(Math.random() * 500),
        });
        navigate('/customer/home');
      }, 1000);
    }
  };

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!phone || !password) {
      setError('Enter both email and password');
      return;
    }

    // Demo admin credentials
    if (phone === 'admin@chettasdosa.com' && password === 'admin123') {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        login({
          phone,
          name: 'Admin User',
          type: 'admin',
        });
        navigate('/admin/dashboard');
      }, 1000);
    } else {
      setError('Invalid credentials. Use admin@chettasdosa.com / admin123');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-green-100 p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-7">
          <h1 className="text-4xl font-bold text-green-700 mb-2">🌿</h1>
          <h2 className="text-2xl font-bold text-gray-800">Green Restro</h2>
          <p className="text-gray-600 mt-1">Delicious Multi-Cuisine Restaurant</p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-lg shadow-lg p-6 sm:p-8">
          {/* Tab Selection */}
          <div className="flex gap-3 mb-6">
            <button
              onClick={() => {
                setIsAdmin(false);
                setStep('phone');
                setError('');
                setPhone('');
                setPassword('');
                setOtp('');
              }}
              className={`flex-1 py-2.5 px-4 rounded-lg font-semibold transition ${
                !isAdmin
                  ? 'bg-green-500 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Customer
            </button>
            <button
              onClick={handleAdminToggle}
              className={`flex-1 py-2.5 px-4 rounded-lg font-semibold transition ${
                isAdmin
                  ? 'bg-green-500 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Admin
            </button>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          )}

          <form onSubmit={isAdmin ? handleAdminLogin : handleCustomerLogin} className="space-y-5">
            {!isAdmin ? (
              <>
                {/* Customer Login */}
                {step === 'phone' && (
                  <>
                    <div>
                      <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                        <Phone className="w-4 h-4" />
                        <span>Phone Number</span>
                      </label>
                      <input
                        type="tel"
                        placeholder="Enter 10-digit phone number"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                        disabled={loading}
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                      />
                      <p className="text-xs text-gray-500 mt-1">Demo: Enter any 10 numbers</p>
                    </div>
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-orange-500 text-white py-2.5 px-4 rounded-lg font-semibold hover:bg-orange-600 transition disabled:opacity-50"
                    >
                      {loading ? 'Sending OTP...' : 'Send OTP'}
                    </button>
                  </>
                )}

                {step === 'otp' && (
                  <>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Enter OTP
                      </label>
                      <input
                        type="text"
                        placeholder="6-digit OTP"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                        disabled={loading}
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                      />
                      <p className="text-xs text-gray-500 mt-1">Demo OTP: 123456</p>
                    </div>
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-orange-500 text-white py-2.5 px-4 rounded-lg font-semibold hover:bg-orange-600 transition disabled:opacity-50"
                    >
                      {loading ? 'Verifying...' : 'Verify & Login'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setStep('phone');
                        setOtp('');
                      }}
                      className="w-full text-green-500 font-semibold hover:text-green-600"
                    >
                      Back
                    </button>
                  </>
                )}
              </>
            ) : (
              <>
                {/* Admin Login */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email/Username
                  </label>
                  <input
                    type="email"
                    placeholder="admin@chettasdosa.com"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    disabled={loading}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      disabled={loading}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-2.5 text-gray-600"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-orange-500 text-white py-2.5 px-4 rounded-lg font-semibold hover:bg-orange-600 transition disabled:opacity-50"
                >
                  {loading ? 'Logging in...' : 'Admin Login'}
                </button>

                <p className="text-xs text-center text-gray-600 mt-2">
                  Demo: admin@chettasdosa.com / admin123
                </p>
              </>
            )}
          </form>
        </div>

        {/* Footer */}
        <p className="text-center text-gray-600 text-xs mt-6">
          © 2024 Green Restro. All rights reserved.
        </p>
      </div>
    </div>
  );
};

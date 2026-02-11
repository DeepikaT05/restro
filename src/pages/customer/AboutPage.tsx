import React from 'react';
import { useNavigate } from 'react-router-dom';

export const AboutPage: React.FC = () => {
  const navigate = useNavigate();
  const primaryColor = '#C87316';
  const backgroundColor = '#FFFAEF';

  return (
    <div className="min-h-screen" style={{ backgroundColor }}>
      <header className="sticky top-0 z-40 shadow" style={{ backgroundColor: primaryColor }}>
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-white">Green Restro</h1>
            <p className="text-sm text-white/90">Frontend restaurant management system</p>
          </div>
          <button
            onClick={() => navigate('/customer/home')}
            className="bg-white/10 text-white px-3 py-2 rounded hover:opacity-90 transition"
          >
            Back to Home
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6 space-y-6">
        <section className="bg-white rounded-lg shadow p-5">
          <h2 className="text-lg font-bold text-gray-900">About Green Restro</h2>
          <p className="text-gray-700 mt-2">
            Green Restro is a warm, family-friendly restaurant where comfort food meets
            fresh ingredients. We serve honest flavors, generous portions, and a dining
            experience that feels like home.
          </p>
        </section>

        <section className="bg-white rounded-lg shadow p-5">
          <h2 className="text-lg font-bold text-gray-900">Our Story</h2>
          <p className="text-gray-700 mt-2">
            What started as a small neighborhood kitchen has grown into a place loved by
            locals for everyday meals and special moments. Our chefs blend classic recipes
            with a modern touch to keep every visit exciting.
          </p>
        </section>

        <section className="bg-white rounded-lg shadow p-5">
          <h2 className="text-lg font-bold text-gray-900">What We Serve</h2>
          <ul className="list-disc pl-5 text-gray-700 mt-3 space-y-1">
            <li>Comfort favorites, street-style bites, and house specials.</li>
            <li>Vegetarian and spicy options for every taste.</li>
            <li>Freshly prepared dishes made to order.</li>
          </ul>
        </section>

        <section className="bg-white rounded-lg shadow p-5">
          <h2 className="text-lg font-bold text-gray-900">Why Guests Love Us</h2>
          <ul className="list-disc pl-5 text-gray-700 mt-3 space-y-1">
            <li>Clean, cozy ambience with quick service.</li>
            <li>Friendly staff and consistent quality.</li>
            <li>Great value for families and groups.</li>
          </ul>
        </section>

        <section className="bg-white rounded-lg shadow p-5">
          <h2 className="text-lg font-bold text-gray-900">Visit Us</h2>
          <div className="text-gray-700 mt-2 space-y-1">
            <p>Open Daily: 11:00 AM - 11:00 PM</p>
            <p>Location: Your City, Main Market Road</p>
            <p>Contact: +91 98765 43210</p>
          </div>
        </section>
      </main>
    </div>
  );
};

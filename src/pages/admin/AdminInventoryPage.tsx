import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, AlertTriangle } from 'lucide-react';

interface InventoryItem {
  id: string;
  name: string;
  category: 'ingredient' | 'packaging' | 'equipment' | 'other';
  unit: string;
  quantity: number;
  minLevel: number;
  costPerUnit: number;
  supplier?: string;
}

export const AdminInventoryPage: React.FC = () => {
  const navigate = useNavigate();
  const [inventory, setInventory] = useState<InventoryItem[]>([
    {
      id: '1',
      name: 'Rice',
      category: 'ingredient',
      unit: 'kg',
      quantity: 50,
      minLevel: 20,
      costPerUnit: 120,
      supplier: 'Local Farm',
    },
    {
      id: '2',
      name: 'Urad Dal',
      category: 'ingredient',
      unit: 'kg',
      quantity: 30,
      minLevel: 15,
      costPerUnit: 150,
      supplier: 'Bulk Supplier',
    },
    {
      id: '3',
      name: 'Chili Powder',
      category: 'ingredient',
      unit: 'kg',
      quantity: 5,
      minLevel: 2,
      costPerUnit: 300,
      supplier: 'Spice House',
    },
    {
      id: '4',
      name: 'Plastic Plates',
      category: 'packaging',
      unit: 'pack',
      quantity: 100,
      minLevel: 50,
      costPerUnit: 200,
      supplier: 'Packaging Co',
    },
  ]);
  const [showForm, setShowForm] = useState(false);

  const lowStockItems = inventory.filter((item) => item.quantity <= item.minLevel);
  const totalValue = inventory.reduce((sum, item) => sum + item.quantity * item.costPerUnit, 0);

  const handleUpdateQuantity = (id: string, newQuantity: number) => {
    setInventory((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: newQuantity } : item))
    );
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-gradient-to-r from-orange-600 to-orange-700 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-6 flex items-center gap-4 justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate('/admin/dashboard')} className="hover:bg-orange-700 p-2 rounded">
              <ArrowLeft className="w-6 h-6" />
            </button>
            <h1 className="text-2xl font-bold">📦 Inventory Management</h1>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 bg-white text-orange-600 px-4 py-2 rounded-lg font-bold hover:bg-orange-50 transition"
          >
            <Plus className="w-5 h-5" />
            Add Item
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-gray-600 text-sm mb-2">Total Items</p>
            <p className="text-3xl font-bold text-gray-800">{inventory.length}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-gray-600 text-sm mb-2">Inventory Value</p>
            <p className="text-3xl font-bold text-orange-600">₹{totalValue.toFixed(0)}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-gray-600 text-sm mb-2">Low Stock Items</p>
            <p className="text-3xl font-bold text-red-600">{lowStockItems.length}</p>
          </div>
        </div>

        {/* Low Stock Alert */}
        {lowStockItems.length > 0 && (
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-8">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-bold text-yellow-800 mb-2">Low Stock Alert</h3>
                <p className="text-yellow-700 text-sm">
                  {lowStockItems.length} item(s) below minimum stock level. Reorder soon!
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Inventory Table */}
        <div className="bg-white rounded-lg shadow overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100 border-b">
              <tr>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Item Name</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Category</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Unit</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Quantity</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Min Level</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Cost/Unit</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Total Value</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Action</th>
              </tr>
            </thead>
            <tbody>
              {inventory.map((item) => (
                <tr key={item.id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4 font-semibold text-gray-800">{item.name}</td>
                  <td className="py-3 px-4 text-gray-700 text-sm">{item.category}</td>
                  <td className="py-3 px-4 text-gray-700">{item.unit}</td>
                  <td className="py-3 px-4">
                    <input
                      type="number"
                      value={item.quantity}
                      onChange={(e) => handleUpdateQuantity(item.id, Number(e.target.value))}
                      className="w-16 px-2 py-1 border border-gray-300 rounded"
                    />
                  </td>
                  <td className="py-3 px-4 text-gray-700">{item.minLevel}</td>
                  <td className="py-3 px-4 text-gray-700">₹{item.costPerUnit}</td>
                  <td className="py-3 px-4 font-semibold text-orange-600">
                    ₹{(item.quantity * item.costPerUnit).toFixed(0)}
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={`text-xs font-bold px-2 py-1 rounded ${
                        item.quantity <= item.minLevel
                          ? 'bg-red-100 text-red-800'
                          : 'bg-green-100 text-green-800'
                      }`}
                    >
                      {item.quantity <= item.minLevel ? '⚠️ Low' : '✓ OK'}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <button className="text-orange-600 hover:text-orange-700 font-semibold text-sm">
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

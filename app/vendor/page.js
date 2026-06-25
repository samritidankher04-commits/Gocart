'use client';

import { useSelector } from 'react-redux';
import Navbar from '@/components/Navbar';
import Link from 'next/link';
import { Package, ShoppingBag, DollarSign, TrendingUp } from 'lucide-react';

export default function VendorDashboard() {
  const { user } = useSelector((state) => state.auth);

  const stats = [
    { label: 'Total Products', value: '0', icon: Package, color: 'bg-blue-500' },
    { label: 'Total Orders', value: '0', icon: ShoppingBag, color: 'bg-green-500' },
    { label: 'Total Revenue', value: '$0.00', icon: DollarSign, color: 'bg-purple-500' },
    { label: 'Active Listings', value: '0', icon: TrendingUp, color: 'bg-orange-500' },
  ];

  return (
    <>
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Vendor Dashboard</h1>
          <Link
            href="/vendor/products/new"
            className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-dark transition"
          >
            Add New Product
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-xl shadow-sm border flex items-center space-x-4">
              <div className={`${stat.color} p-3 rounded-lg text-white`}>
                <stat.icon size={24} />
              </div>
              <div>
                <p className="text-gray-500 text-sm">{stat.label}</p>
                <p className="text-2xl font-bold">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <h2 className="text-xl font-bold mb-4">Recent Products</h2>
            <div className="text-center py-10 text-gray-500">
              <p>No products added yet.</p>
              <Link href="/vendor/products/new" className="text-primary hover:underline mt-2 inline-block">
                Add your first product
              </Link>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <h2 className="text-xl font-bold mb-4">Recent Orders</h2>
            <div className="text-center py-10 text-gray-500">
              <p>No orders received yet.</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

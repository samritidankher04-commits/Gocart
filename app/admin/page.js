'use client';

import { useSelector } from 'react-redux';
import Navbar from '@/components/Navbar';
import Link from 'next/link';
import { Users, Store, Package, ShoppingCart, DollarSign } from 'lucide-react';

export default function AdminDashboard() {
  const { user } = useSelector((state) => state.auth);

  const stats = [
    { label: 'Total Users', value: '0', icon: Users, color: 'bg-blue-500' },
    { label: 'Total Vendors', value: '0', icon: Store, color: 'bg-green-500' },
    { label: 'Total Products', value: '0', icon: Package, color: 'bg-purple-500' },
    { label: 'Total Orders', value: '0', icon: ShoppingCart, color: 'bg-orange-500' },
    { label: 'Total Revenue', value: '$0.00', icon: DollarSign, color: 'bg-red-500' },
  ];

  return (
    <>
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-xl shadow-sm border flex items-center space-x-4">
              <div className={`${stat.color} p-3 rounded-lg text-white`}>
                <stat.icon size={24} />
              </div>
              <div>
                <p className="text-gray-500 text-sm">{stat.label}</p>
                <p className="text-xl font-bold">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <h2 className="text-xl font-bold mb-4">Recent Orders</h2>
              <div className="text-center py-10 text-gray-500">
                <p>No orders found.</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <h2 className="text-xl font-bold mb-4">Vendor Requests</h2>
              <div className="text-center py-10 text-gray-500">
                <p>No pending vendor registrations.</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
              <div className="space-y-2">
                <Link href="/admin/categories" className="block w-full text-center bg-gray-100 py-2 rounded-lg hover:bg-gray-200 transition">
                  Manage Categories
                </Link>
                <Link href="/admin/users" className="block w-full text-center bg-gray-100 py-2 rounded-lg hover:bg-gray-200 transition">
                  Manage Users
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

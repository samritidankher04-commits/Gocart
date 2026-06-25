'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useSelector } from 'react-redux';

export default function ProfilePage() {
  const { user } = useSelector((state) => state.auth);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="container mx-auto flex-1 px-4 py-12">
        <div className="mx-auto max-w-3xl rounded-2xl border bg-white p-8 shadow-sm">
          <h1 className="mb-6 text-3xl font-bold text-gray-900">Profile</h1>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl bg-gray-50 p-4">
              <p className="text-sm text-gray-500">Name</p>
              <p className="text-lg font-semibold text-gray-900">{user?.name || 'Guest User'}</p>
            </div>
            <div className="rounded-xl bg-gray-50 p-4">
              <p className="text-sm text-gray-500">Email</p>
              <p className="text-lg font-semibold text-gray-900">{user?.email || 'Not available'}</p>
            </div>
            <div className="rounded-xl bg-gray-50 p-4">
              <p className="text-sm text-gray-500">Role</p>
              <p className="text-lg font-semibold text-gray-900">{user?.role || 'CUSTOMER'}</p>
            </div>
            <div className="rounded-xl bg-gray-50 p-4">
              <p className="text-sm text-gray-500">Account Status</p>
              <p className="text-lg font-semibold text-gray-900">Active</p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

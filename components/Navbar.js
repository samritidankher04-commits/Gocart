'use client';

import Link from 'next/link';
import { useSelector, useDispatch } from 'react-redux';
import { ShoppingCart, Heart, User, LogOut, Search } from 'lucide-react';
import { logout, logoutUser } from '@/redux/slices/authSlice';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Navbar() {
  const { user } = useSelector((state) => state.auth);
  const { totalQuantity } = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const router = useRouter();
  const [search, setSearch] = useState('');

  const handleLogout = async () => {
    await dispatch(logoutUser());
    dispatch(logout());
    router.push('/login');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      router.push(`/products?search=${search}`);
    }
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold text-primary">
          GoCart
        </Link>

        <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md mx-8 relative">
          <input
            type="text"
            placeholder="Search products..."
            className="w-full border rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="submit" className="absolute right-3 top-2 text-gray-500">
            <Search size={20} />
          </button>
        </form>

        <div className="flex items-center space-x-6">
          <Link href="/products" className="text-gray-600 hover:text-primary">
            Shop
          </Link>
          
          <Link href="/cart" className="relative text-gray-600 hover:text-primary">
            <ShoppingCart size={24} />
            {totalQuantity > 0 && (
              <span className="absolute -top-2 -right-2 bg-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {totalQuantity}
              </span>
            )}
          </Link>

          <Link href="/wishlist" className="text-gray-600 hover:text-primary">
            <Heart size={24} />
          </Link>

          {user ? (
            <div className="flex items-center space-x-4">
              <Link href={user.role === 'ADMIN' ? '/admin' : user.role === 'VENDOR' ? '/vendor' : '/profile'} className="text-gray-600 hover:text-primary flex items-center">
                <User size={24} className="mr-1" />
                <span className="hidden sm:inline">{user.name}</span>
              </Link>
              <button onClick={handleLogout} className="text-gray-600 hover:text-red-500">
                <LogOut size={24} />
              </button>
            </div>
          ) : (
            <Link href="/login" className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-dark transition">
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}

'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { ArrowRight, Star, Shield, Zap } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-blue-50 to-indigo-50 py-20">
          <div className="container mx-auto px-4 flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-10 md:mb-0">
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                Shop the Best <span className="text-primary">Deals</span> Online
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Discover a wide range of products from multiple vendors. Fast shipping, easy returns, and secure payments.
              </p>
              <div className="flex space-x-4">
                <Link
                  href="/products"
                  className="bg-primary text-white px-8 py-3 rounded-xl font-bold flex items-center space-x-2 hover:bg-primary-dark transition"
                >
                  <span>Start Shopping</span>
                  <ArrowRight size={20} />
                </Link>
                <Link
                  href="/register?role=VENDOR"
                  className="bg-white text-gray-900 border px-8 py-3 rounded-xl font-bold hover:bg-gray-50 transition"
                >
                  Become a Vendor
                </Link>
              </div>
            </div>
            <div className="md:w-1/2 relative">
              <div className="bg-primary/10 rounded-full w-[400px] h-[400px] absolute -top-10 -right-10 blur-3xl"></div>
              <div className="relative bg-white p-8 rounded-2xl shadow-xl border">
                <div className="grid grid-cols-2 gap-4">
                  <div className="h-40 bg-gray-100 rounded-lg animate-pulse"></div>
                  <div className="h-40 bg-gray-100 rounded-lg animate-pulse"></div>
                  <div className="h-40 bg-gray-100 rounded-lg animate-pulse"></div>
                  <div className="h-40 bg-gray-100 rounded-lg animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
                  <Star size={32} />
                </div>
                <h3 className="text-xl font-bold mb-4">Top Rated Products</h3>
                <p className="text-gray-600">We only curate the best products from our trusted vendors.</p>
              </div>
              <div className="text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600">
                  <Shield size={32} />
                </div>
                <h3 className="text-xl font-bold mb-4">Secure Payments</h3>
                <p className="text-gray-600">Your transactions are safe with our end-to-end encryption.</p>
              </div>
              <div className="text-center">
                <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-purple-600">
                  <Zap size={32} />
                </div>
                <h3 className="text-xl font-bold mb-4">Fast Delivery</h3>
                <p className="text-gray-600">Experience lightning-fast delivery at your doorstep.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-center">Shop by Category</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {['Electronics', 'Fashion', 'Home', 'Beauty'].map((cat) => (
                <Link
                  key={cat}
                  href={`/products?category=${cat.toLowerCase()}`}
                  className="bg-white p-8 rounded-2xl shadow-sm border text-center hover:shadow-md transition group"
                >
                  <h4 className="text-xl font-bold group-hover:text-primary transition">{cat}</h4>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

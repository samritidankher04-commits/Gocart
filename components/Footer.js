'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-white border-t mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-primary">GoCart</h3>
            <p className="text-gray-500 text-sm">
              Your one-stop shop for everything. Quality products, competitive prices, and fast delivery.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Shop</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link href="/products" className="hover:text-primary">All Products</Link></li>
              <li><Link href="/products?category=electronics" className="hover:text-primary">Electronics</Link></li>
              <li><Link href="/products?category=fashion" className="hover:text-primary">Fashion</Link></li>
              <li><Link href="/products?category=home" className="hover:text-primary">Home & Garden</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Account</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link href="/profile" className="hover:text-primary">Profile</Link></li>
              <li><Link href="/orders" className="hover:text-primary">Orders</Link></li>
              <li><Link href="/wishlist" className="hover:text-primary">Wishlist</Link></li>
              <li><Link href="/cart" className="hover:text-primary">Cart</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link href="/" className="hover:text-primary">Home</Link></li>
              <li><Link href="/products" className="hover:text-primary">Browse Products</Link></li>
              <li><Link href="/register?role=VENDOR" className="hover:text-primary">Sell on GoCart</Link></li>
              <li><Link href="/login" className="hover:text-primary">Sign In</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t mt-12 pt-8 text-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} GoCart. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

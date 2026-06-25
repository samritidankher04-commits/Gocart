'use client';

import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '@/redux/slices/cartSlice';
import Navbar from '@/components/Navbar';
import Image from 'next/image';
import axios from 'axios';
import { ShoppingCart, Heart, Star, ShieldCheck, Truck } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ProductDetailsPage({ params }) {
  const { id } = params;
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(`/api/products/${id}`);
        setProduct(response.data);
      } catch (error) {
        toast.error('Failed to fetch product');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <div className="animate-pulse">Loading...</div>;
  if (!product) return <div>Product not found</div>;

  return (
    <>
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="relative h-[500px] w-full bg-gray-100 rounded-2xl overflow-hidden">
            <Image
              src={product.images[0] || '/placeholder.png'}
              alt={product.name}
              fill
              className="object-contain"
            />
          </div>

          <div className="space-y-6">
            <div>
              <p className="text-primary font-semibold uppercase tracking-wider">{product.category.name}</p>
              <h1 className="text-4xl font-bold text-gray-900">{product.name}</h1>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center text-yellow-400">
                <Star size={20} fill="currentColor" />
                <span className="ml-1 text-gray-700 font-medium">4.5</span>
              </div>
              <span className="text-gray-400">|</span>
              <span className="text-gray-500">{product.reviews.length} reviews</span>
            </div>

            <p className="text-3xl font-bold text-primary">${product.price.toFixed(2)}</p>

            <p className="text-gray-600 leading-relaxed">{product.description}</p>

            <div className="flex items-center space-x-4 pt-4">
              <button
                onClick={() => {
                  dispatch(addToCart(product));
                  toast.success('Added to cart!');
                }}
                className="flex-1 bg-primary text-white py-4 rounded-xl font-bold flex items-center justify-center space-x-2 hover:bg-primary-dark transition"
              >
                <ShoppingCart size={24} />
                <span>Add to Cart</span>
              </button>
              <button className="p-4 border rounded-xl hover:bg-gray-50 transition">
                <Heart size={24} className="text-gray-400 hover:text-red-500" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-8 border-t">
              <div className="flex items-center space-x-3 text-gray-600">
                <Truck size={24} className="text-primary" />
                <div>
                  <p className="text-sm font-semibold">Free Delivery</p>
                  <p className="text-xs">On orders over $50</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 text-gray-600">
                <ShieldCheck size={24} className="text-primary" />
                <div>
                  <p className="text-sm font-semibold">2 Year Warranty</p>
                  <p className="text-xs">Full replacement</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

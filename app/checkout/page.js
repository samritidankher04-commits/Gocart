'use client';

import { useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { createOrder } from '@/redux/slices/orderSlice';
import { clearCart } from '@/redux/slices/cartSlice';
import toast from 'react-hot-toast';

export default function CheckoutPage() {
  const dispatch = useDispatch();
  const router = useRouter();
  const { items, totalAmount } = useSelector((state) => state.cart);
  const [formData, setFormData] = useState({
    street: '123 Demo Street',
    city: 'Sample City',
    state: 'Demo State',
    zipCode: '000000',
    country: 'India',
  });

  const orderItems = useMemo(
    () =>
      items.map((item) => ({
        productId: item.id,
        quantity: item.quantity,
        price: item.price,
      })),
    [items]
  );

  const handleChange = (event) => {
    setFormData((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (items.length === 0) {
      toast.error('Your cart is empty');
      return;
    }

    const result = await dispatch(
      createOrder({
        items: orderItems,
        totalAmount,
        address: formData,
      })
    );

    if (createOrder.fulfilled.match(result)) {
      dispatch(clearCart());
      toast.success('Order placed successfully');
      router.push('/orders');
    } else {
      toast.error(result.payload || 'Failed to place order');
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="container mx-auto flex-1 px-4 py-12">
        <div className="mx-auto max-w-4xl rounded-2xl border bg-white p-8 shadow-sm">
          <h1 className="mb-8 text-3xl font-bold text-gray-900">Checkout</h1>
          <div className="grid gap-8 lg:grid-cols-2">
            <form className="space-y-4" onSubmit={handleSubmit}>
              <input name="street" value={formData.street} onChange={handleChange} className="w-full rounded-lg border px-4 py-3" placeholder="Street address" />
              <input name="city" value={formData.city} onChange={handleChange} className="w-full rounded-lg border px-4 py-3" placeholder="City" />
              <input name="state" value={formData.state} onChange={handleChange} className="w-full rounded-lg border px-4 py-3" placeholder="State" />
              <input name="zipCode" value={formData.zipCode} onChange={handleChange} className="w-full rounded-lg border px-4 py-3" placeholder="ZIP code" />
              <input name="country" value={formData.country} onChange={handleChange} className="w-full rounded-lg border px-4 py-3" placeholder="Country" />
              <button className="w-full rounded-lg bg-primary py-3 font-semibold text-white transition hover:bg-primary-dark">
                Place Order
              </button>
            </form>

            <div className="rounded-2xl bg-gray-50 p-6">
              <h2 className="mb-4 text-xl font-bold text-gray-900">Order Summary</h2>
              <div className="space-y-3">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center justify-between text-sm text-gray-700">
                    <span>
                      {item.name} x {item.quantity}
                    </span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 border-t pt-4 text-lg font-bold text-gray-900">
                Total: ${totalAmount.toFixed(2)}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

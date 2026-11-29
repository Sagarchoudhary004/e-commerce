
import React, { useContext } from 'react';
import orderContext from '../context/orderContext';

export default function Checkout() {
  const { checkoutItems } = useContext(orderContext);

  const subtotal = checkoutItems.reduce(
    (total, item) => total + Number(item.price) * item.quantity,
    0
  );

  return (
    <section className="min-h-screen w-full bg-gray-50 px-4 py-8 sm:px-6">
      <div className="w-full">

        <h1 className="mb-2 text-3xl font-bold text-gray-900">
          Checkout
        </h1>
        <p className="mb-8 text-gray-500">
          Complete your order details below.
        </p>

        <div className="grid w-full grid-cols-1 gap-6 lg:grid-cols-3">

          {/* Left Section */}
          <div className="space-y-6 lg:col-span-2">

            {/* Delivery Address */}
            <div className="rounded-xl border bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-xl font-semibold">
                Delivery Address
              </h2>

              <p className="mb-4 text-sm text-gray-500">
                Where should we deliver your order?
              </p>

              <button className="rounded-lg border border-blue-600 px-4 py-2 font-medium text-blue-600 hover:bg-blue-50">
                + Add New Address
              </button>
            </div>

            {/* Payment Method */}
            <div className="rounded-xl border bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-xl font-semibold">
                Payment Method
              </h2>

              <div className="rounded-lg border border-blue-500 bg-blue-50 p-4">
                <p className="font-medium">Cash on Delivery</p>
                <p className="mt-1 text-sm text-gray-500">
                  Pay when your order arrives.
                </p>
              </div>
            </div>

          </div>

          {/* Right Section */}
          <div>
            <div className="rounded-xl border bg-white p-6 shadow-sm">

              <h2 className="mb-5 text-xl font-semibold">
                Order Summary
              </h2>

              <div className="space-y-4">
                {checkoutItems.map((item) => (
                  <div key={item._id} className="flex gap-3">
                    <img
                      src={item.image}
                      alt={item.productName}
                      className="h-16 w-16 rounded-lg bg-gray-100 object-contain"
                    />

                    <div className="flex-1">
                      <h3 className="font-medium">
                        {item.productName}
                      </h3>
                      <p className="text-sm text-gray-500">
                        Qty: {item.quantity}
                      </p>
                      <p className="font-semibold">
                        ₹{Number(item.price).toLocaleString('en-IN')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* <div>
                {checkoutItems.map((item) => (
                  <div>
                    <h3>{item.productName}</h3>
                    <img src={item.image} alt={item.productName} />
                    <p>Qty:{item.quantity}</p>
                    <p>Price {item.price}</p>

                  </div>

                ))}
              </div> */}

              <div className="mt-6 space-y-3 border-t pt-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span>₹{subtotal.toLocaleString('en-IN')}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="text-green-600">Free</span>
                </div>

                <div className="flex justify-between border-t pt-3 text-lg font-bold">
                  <span>Total</span>
                  <span>₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
              </div>
             

              <button className="mt-6 w-full rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700">
                Place Order
              </button>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

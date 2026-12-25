
import React, { useContext, useEffect } from 'react';
import orderContext from '../context/orderContext';
import toast from 'react-hot-toast';

export default function Orders() {
  const { setorders, orders } = useContext(orderContext);

  useEffect(() => {
    const orderData = async () => {
      try {
        const response = await fetch(
          "http://localhost:8000/api/v1/order/getMyOrders",
          {
            method: "GET",
            credentials: "include"
          }
        );

        if (!response.ok) {
          throw new Error("Failed to load orders");
        }

        const data = await response.json();
        setorders(data.order);

      } catch (error) {
        console.log("Failed to load orders", error);
      }
    };

    orderData();
  }, [setorders]);




  const handleCancelOrder = async (orderId) => {
    try {
      const response = await fetch(`http://localhost:8000/api/v1/order/cancelOrder/${orderId}`, {
        method: "PATCH",
        credentials: "include",
        headers: {
          "Content-Type": "application/json"
        },
      })
      if (!response.ok) {
        throw new Error("Faild to cancel order")
      }
      const data = await response.json()
      setorders((prevOrders) =>
        prevOrders.map((order) => {
          if (order._id === orderId) {
            return data.order;
          } else {
            return order;
          }
        })
      );

    } catch (error) {
      console.log("faild to cancel order", error);

    }
  }

  const handleDelete = async (orderId) => {
    try {
      const response = await fetch(`http://localhost:8000/api/v1/order/deleteOrder/${orderId}`, {
        method: "DELETE",
        credentials: "include",
        headers: {
          "Content-Type": "application/json"
        },
      });
      if (!response.ok) {
        throw new Error("Faild to delete order")
      }
      const data = await response.json()
      setorders((deleteorders) => {
        return deleteorders.filter((order) => {
          return order._id !== orderId
        })

      })

    } catch (error) {
      console.log("Faild to delete order", error);

    }
  }


  return (
    <div className="min-h-screen bg-gray-50 px-3 py-6 sm:px-6">

      <div className="mx-auto max-w-5xl">

        {/* Heading */}
        <div className="mb-5">
          <h1 className="text-2xl font-bold text-gray-900">
            My Orders
          </h1>
          <p className="mt-1 text-xs text-gray-500">
            View and track your orders
          </p>
        </div>

        {/* Empty Orders */}
        {orders.length === 0 ? (
          <div className="rounded-xl border border-gray-200 bg-white px-4 py-12 text-center">
            <h2 className="text-lg font-semibold text-gray-800">
              No orders found
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              You haven't placed any orders yet.
            </p>
          </div>
        ) : (

          <div className="space-y-4">

            {orders.map((order) => (

              <div
                key={order._id}
                className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm"
              >

                {/* Order Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 bg-gray-50 px-4 py-3">

                  <div>
                    <p className="text-[11px] text-gray-500">
                      Order ID
                    </p>
                    <p className="mt-0.5 break-all text-xs font-semibold text-gray-800">
                      {order._id}
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] text-gray-500">
                      Status
                    </p>

                    <span className={`mt-1 inline-block rounded-full px-2.5 py-1 text-[11px] font-semibold ${order.orderStatus === "Delivered"
                      ? "bg-green-100 text-green-700"
                      : order.orderStatus === "Cancelled"
                        ? "bg-red-100 text-red-700"
                        : "bg-yellow-100 text-yellow-700"
                      }`}>
                      {order.orderStatus}
                    </span>
                  </div>

                  <div>
                    <p className="text-[11px] text-gray-500">
                      Payment
                    </p>
                    <p className="mt-1 text-xs font-semibold text-gray-800">
                      {order.paymentMethod}
                    </p>
                  </div>

                </div>

                {/* Products */}
                <div className="px-4 py-3">

                  <div className="space-y-3">

                    {order.items.map((item, index) => (

                      <div
                        key={item._id || index}
                        className="flex items-center gap-3 rounded-lg border border-gray-100 p-2"
                      >

                        <img
                          src={item.image}
                          alt={item.productName}
                          className="h-16 w-16 shrink-0 rounded-lg bg-gray-50 object-contain sm:h-20 sm:w-20"
                        />

                        <div className="min-w-0 flex-1">

                          <h3 className="truncate text-sm font-semibold text-gray-800">
                            {item.productName}
                          </h3>

                          <p className="mt-1 text-xs text-gray-500">
                            Qty: {item.quantity}
                          </p>

                          <p className="mt-1 text-xs font-medium text-gray-700">
                            ₹{item.price}
                          </p>

                        </div>

                        <p className="shrink-0 text-sm font-semibold text-gray-900">
                          ₹{item.price * item.quantity}
                        </p>

                      </div>

                    ))}

                  </div>

                </div>

                {/* Delivery Address */}
                <div className="border-t border-gray-100 px-4 py-3">

                  <h3 className="mb-1.5 text-xs font-semibold text-gray-800">
                    📍 Delivery Address
                  </h3>

                  <div className="text-xs leading-5 text-gray-500">

                    <p className="font-semibold text-gray-700">
                      {order.deliveryAddress?.fullName}
                    </p>

                    <p>
                      {order.deliveryAddress?.mobile}
                    </p>

                    <p>
                      {order.deliveryAddress?.house},{" "}
                      {order.deliveryAddress?.street}
                    </p>

                    <p>
                      Pincode: {order.deliveryAddress?.pincode}
                    </p>

                  </div>

                </div>

                {/* Total Amount */}
                <div className="flex items-center justify-between border-t border-gray-100 bg-gray-50 px-4 py-3">

                  <span className="text-xs font-medium text-gray-600">
                    Total Amount
                  </span>

                  <span className="text-lg font-bold text-indigo-600">
                    ₹{order.totalAmount}
                  </span>

                </div>

                {/* Order Actions */}
                <div className="flex justify-end gap-2 border-t border-gray-100 px-4 py-3">

                  {/* Cancel Order */}
                  <button

                    onClick={() => {

                      const result = window.confirm("Are you sure you want to cancel this order?");
                      if (result === true) {
                        handleCancelOrder(order._id)
                      }
                    }
                    }
                    disabled={
                      order.orderStatus === "Cancelled" ||
                      order.orderStatus === "Delivered"
                    }
                    className="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Cancel Order
                  </button>

                  {/* Delete Order */}
                  <button
                    onClick={() => {
                      if (order.orderStatus === "Cancelled") {
                        handleDelete(order._id)
                      } else {
                        toast.error("Please cancel the order first", {
                          id: "first"
                        })
                      }
                    }
                    }
                    className="rounded-lg bg-gray-800 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-gray-700"
                  >
                    Delete
                  </button>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
}

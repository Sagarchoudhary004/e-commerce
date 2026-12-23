
import React, { useContext, useState, useEffect, use } from 'react';
import { useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

import orderContext from '../context/orderContext';
import CartContext from '../context/CartContext';
import { Pencil, Trash2 } from "lucide-react";


export default function Checkout() {
  const {clearCart } = useContext(CartContext);
  const { checkoutItems, addresses, setAddresses,clearCartData } = useContext(orderContext);
  const [fullName, setFullName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("")
  const [pincode, setPincode] = useState("")
  const [houseName, setHouseName] = useState("")
  const [streetAddress, setStreetAddress] = useState("")
  const [showForm, setShowForm] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [editAddressId, setEditAddressId] = useState(null);
  const [deleteAddressId, setDeleteAddressId] = useState(null)

const navigate = useNavigate()
  const handlePlaceOrder = async () => {
    if (selectedAddress == null) {
      toast.error("Please select address first", {
        id: "address-error"
      });
      return
    }
    
  
  if (checkoutItems.length == 0) {
    toast.error("Plese add the item", {
      id: "cart-error"
    })
    return
  }
  const orderdetail = async () =>{
  try {
      const response = await fetch("http://localhost:8000/api/v1/order/addOrder",{
        method: "POST",
        credentials: "include", 
        headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        items: checkoutItems,
        deliveryAddress: selectedAddress
      })
      
      }
      )
       if (!response.ok) {
            throw new Error("Failed to add order");
          }else{
            toast.success("order placed successfully",{
              id:"order-success"
            })
            clearCart()
            clearCartData()
            navigate("/orders")
          }
          
          
  } catch (error) {
        toast.error(error.message,{
          id: "order-fail"
        })
  }
   
  }
   await orderdetail()
}
  const subtotal = checkoutItems.reduce(
    (total, item) => total + Number(item.price) * item.quantity,
    0

  );
  const openForm = () => {
    setShowForm(true);

  }
  const location = useLocation();
  const openAddress = location.state?.openAddress ?? false;
  useEffect(() => {
    if (openAddress == true) {
      setShowForm(true)
    }
  }, [openAddress])

  const addressId = location.state?.addressId;

  useEffect(() => {
    const address = addresses.find(
      (item) => item._id == addressId
    )
    if (address) {
      setEditAddressId(address._id);
      setFullName(address.fullName);
      setMobileNumber(address.mobileNumber);
      setPincode(address.pincode);
      setHouseName(address.houseName);
      setStreetAddress(address.streetAddress);
      setShowForm(true);
    }
  }, [addressId, addresses])


  const saveAddress = async () => {
    const newAddress = {

      fullName,
      mobileNumber,
      houseName,
      streetAddress,
      pincode,
    };
    try {
      if (editAddressId === null) {
        const response = await fetch("http://localhost:8000/api/v1/address/addAddress", {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            fullName,
            mobileNumber,
            houseName,
            streetAddress,
            pincode,
          })

        })
        if (!response.ok) {
          throw new Error("Failed to save address");
        }
        const data = await response.json();
        setAddresses([...addresses, data.address]);
      } else {
        const editResponse = await fetch(`http://localhost:8000/api/v1/address/updateAddress/${editAddressId}`, {
          method: "PUT",
          credentials: 'include',
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            fullName,
            mobileNumber,
            houseName,
            streetAddress,
            pincode,
          })

        })
        if (!editResponse.ok) {
          throw new Error("Failed to edit address");
        }
        const data = await editResponse.json();
        setAddresses(
          addresses.map((address) => {
            if (address._id == editAddressId) {
              return data.address
            } else {
              return address
            }
          })
        );

      }


    } catch (error) {
      console.log("Error faild to save addresses:", error);
    }

  }
  const handleDeleteAddress = async (id) => {
    try {
      const response = await fetch(`http://localhost:8000/api/v1/address/deleteAddress/${id}`, {
        method: "DELETE",
        credentials: 'include',
        headers: {
          "Content-Type": "application/json"
        },
      })
      const result = addresses.filter((address) => address._id !== id);
      setAddresses(result)
      if (!response.ok) {
        throw new Error("Failed to delete address");
      }
    } catch (error) {
      console.log("Error faild to delete address", error);

    }
  }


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

              <button onClick={openForm} className="rounded-lg border border-blue-600 px-4 py-2 font-medium text-blue-600 hover:bg-blue-50">
                + Add New Address
              </button>

              {showForm && (
                <div className="mt-6 rounded-xl border border-gray-200 bg-gray-50 p-5 sm:p-6">
                  <h2 className="mb-5 text-lg font-semibold text-gray-800">
                    Add New Address
                  </h2>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <input
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      type="text"
                      placeholder="Full Name"
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />

                    <input
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      type="tel"
                      placeholder="Enter your mobile number"
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />

                    <input
                      value={houseName}
                      onChange={(e) => setHouseName(e.target.value)}
                      type="text"
                      placeholder="House / Flat Number"
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />

                    <input
                      value={streetAddress}
                      onChange={(e) => setStreetAddress(e.target.value)}
                      type="text"
                      placeholder="Street Address"
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                    <input
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      type="tel"
                      placeholder="Pin Code"
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                  <div className="mt-6 flex justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setShowForm(false)}
                      className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100"
                    >
                      Cancel
                    </button>

                    <button
                      onClick={() => {
                        saveAddress();
                        setShowForm(false)
                      }}
                      type="button"
                      className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
                    >
                      Save Address
                    </button>
                  </div>

                </div>

              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {addresses.map((address) => {
                  return (
                    <div
                      key={address._id}
                      className={`bg-white border ${selectedAddress && selectedAddress._id === address._id ? "border-blue-400" : "border-gray-200"}  
                       rounded-xl p-5 shadow-sm hover:shadow-md  transition-all duration-300`}
                    >

                      <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg font-semibold text-gray-800">
                          {address.fullName}
                        </h3>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => {
                              setEditAddressId(address._id),
                                setFullName(address.fullName),
                                setHouseName(address.houseName),
                                setMobileNumber(address.mobileNumber),
                                setPincode(address.pincode),
                                setStreetAddress(address.streetAddress),
                                setShowForm(true);
                            }}
                            className="flex items-center gap-1 text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 px-3 py-1.5 rounded-full">
                            <Pencil size={13} />
                            Edit
                          </button>

                          <button
                            onClick={() => {
                              handleDeleteAddress(address._id)
                            }}
                            className="text-xs inline-flex items-center gap-1 font-semibold text-red-700 bg-red-50 border border-red-200 px-3 py-1.5 rounded-full">
                            <Trash2 size={15} />
                            Delete
                          </button>
                        </div>
                      </div>


                      <div className="space-y-2 text-sm text-gray-600">
                        <p>
                          <span className="font-medium text-gray-800">Mobile:</span>{" "}
                          {address.mobileNumber}
                        </p>

                        <p>
                          <span className="font-medium text-gray-800">House:</span>{" "}
                          {address.houseName}
                        </p>

                        <p>
                          <span className="font-medium text-gray-800">Street:</span>{" "}
                          {address.streetAddress}
                        </p>

                        <p>
                          <span className="font-medium text-gray-800">Pincode:</span>{" "}
                          {address.pincode}
                        </p>
                      </div>


                      <div

                        className="border-t  border-gray-100 mt-4 pt-3 flex justify-end">
                        <button onClick={() => setSelectedAddress(address)}
                          className="text-sm font-semibold text-blue-600 hover:text-blue-800">
                          Deliver Here →
                        </button>

                      </div>
                    </div>
                  );
                })}
              </div>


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


              <button
                
                onClick={handlePlaceOrder}
                className="mt-6 w-full rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700">
                Place Order
              </button>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}


import React, { useState, useEffect } from 'react';
import { Pencil, Trash2 } from "lucide-react";
import {useNavigate} from "react-router-dom"

export default function Account() {
  const navigate = useNavigate();
  const [user, setUser] = useState({});
  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(true);


  const handleEdit = (address)=>{
    navigate("/checkout", {state :{addressId: address._id}})
  }
  const addAddress = ()=>{
    navigate("/checkout",{state:{openAddress : true}})
  }
  
  const deleteAddress = async(id)=>{
   try {
    const response = await fetch(`http://localhost:8000/api/v1/address/deleteAddress/${id}`,{
     method: 'DELETE',
     credentials : 'include'
    })
    const  result = addresses.filter((address) => address._id !== id);
    setAddresses(result)
     if (!response.ok) {
         throw new Error("Failed to delete address");
       }
   } catch (error) {
     console.log("Failed to delete address",error);
     
   }
  }


  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await fetch(
          'http://localhost:8000/api/v1/user/profile',
          {
            method: 'GET',
            credentials: 'include'
          }
        );

        if (response.ok) {
          const data = await response.json();
          setUser(data.user);
        }
      } catch (error) {
        console.log('Failed to find details', error);
      }
    };

    fetchUser();
  }, []);

  useEffect(() => {
    const fetchAddresses = async () => {
      try {
        const response = await fetch(
          'http://localhost:8000/api/v1/address/getAddresses',
          {
            method: 'GET',
            credentials: 'include'
          }
        );

        if (response.ok) {
          const data = await response.json();
          setAddresses(data.address || []);
        }
      } catch (error) {
        console.log('Failed to find addresses', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAddresses();
  }, []);

  const initials = user.fullName
    ? user.fullName.trim().split(' ').map(name => name[0]).slice(0, 2).join('').toUpperCase()
    : 'U';

  return (
    <div className="min-h-screen bg-gray-50 py-6 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">

        {/* Page Heading */}
        <div className="mb-5">
          <h1 className="text-2xl font-semibold text-gray-900">
            My Account
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage your personal information and saved addresses.
          </p>
        </div>

        {/* Personal Details */}
        <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-5 mb-5">

          <div className="flex items-center gap-3 mb-5">
            <div className="w-12 h-12 rounded-full bg-orange-100 text-orange-700 flex items-center justify-center text-lg font-semibold">
              {initials}
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                Personal Details
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                Your account information
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-gray-500 mb-1">
                Full Name
              </p>
              <p className="text-sm font-medium text-gray-900">
                {user.fullName || 'Not available'}
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-500 mb-1">
                Email Address
              </p>
              <p className="text-sm font-medium text-gray-900 break-all">
                {user.email || 'Not available'}
              </p>
            </div>
          </div>
        </div>

        {/* Saved Addresses */}
        <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-5">

          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                Saved Addresses
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                Your saved delivery locations
              </p>
            </div>

            <span className="text-xs bg-gray-100 text-gray-700 px-2.5 py-1 rounded-full">
              {addresses.length} Addresses
            </span>
          </div>

          {loading ? (
            <p className="text-sm text-gray-500 py-5 text-center">
              Loading addresses...
            </p>
          ) : addresses.length === 0 ? (
            <div className="text-center py-8 border border-dashed border-gray-300 rounded-lg text-blue-500">
              <button onClick={addAddress}>+ Add New Address</button>
              <p className="text-xs text-gray-500 mt-1">
                Your saved delivery addresses will appear here.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {addresses.map((address) => (
                <div
                  key={address._id}
                  className="border border-gray-200 rounded-lg p-4 hover:border-gray-400 transition-colors"
                >
                  <div className="flex items-center justify-between mb-3 gap-2">
                    <h3 className="text-sm font-semibold text-gray-900">
                      {address.fullName}
                    </h3>

                    <div className="flex items-center gap-2">
                      <button
                      
                      onClick={()=>{
                        handleEdit(address)
                      }}
                        className="flex items-center gap-1 text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 px-3 py-1.5 rounded-full">
                        <Pencil size={13} />
                        Edit
                      </button>

                      <button
                       onClick={()=>{
                        deleteAddress(address._id)
                       }}
                        className="text-xs inline-flex items-center gap-1 font-semibold text-red-700 bg-red-50 border border-red-200 px-3 py-1.5 rounded-full">
                        <Trash2 size={15} />
                        Delete
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1.5 text-xs text-gray-600">
                    <p>{address.houseName}</p>
                    <p>{address.streetAddress}</p>
                    <p>{address.pincode}</p>
                    <p className="pt-1 font-medium text-gray-800">
                      Mobile: {address.mobileNumber}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

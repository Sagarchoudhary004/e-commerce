import React from 'react'
import { useContext } from 'react'
import orderContext from '../context/orderContext'

export default function Checkout() {

  const { checkoutItems } = useContext(orderContext)
  // console.log(checkoutItems);
  return (
    
<div>

  {/* Left Section */}
  <div>

    {/* Delivery Address */}
    <div>
      <h2>Delivery Address</h2>
      <p>Where should we deliver your order?</p>

    </div>

    {/* Payment Method */}
    <div>
      <h2>Payment Method</h2>
    </div>

  </div>

  {/* Right Section */}
  <div>

    {/* Order Summary */}
    <div>
      <h2>Order Summary</h2>
    </div>

  </div>

</div>

  )
}

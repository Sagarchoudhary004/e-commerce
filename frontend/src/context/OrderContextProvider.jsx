import React, { useState, useEffect } from "react";

import orderContext from "./orderContext";



const OrderContextProvider = ({ children }) => {
    const [checkoutItems, setCheckoutItems] = useState(() => {
        const savedItems = localStorage.getItem("checkoutItems")
        return savedItems ? JSON.parse(savedItems) : [];
    });

    useEffect(() => {
        localStorage.setItem("checkoutItems", JSON.stringify(checkoutItems))

    }, [checkoutItems])
    const [orders, setorders] = useState([]);
    const [addresses, setAddresses] = useState([])

  

    return (
        <orderContext.Provider value={{ orders, setorders, checkoutItems, setCheckoutItems, addresses, setAddresses }}>
            {children}
        </orderContext.Provider>
    )

}

export default OrderContextProvider
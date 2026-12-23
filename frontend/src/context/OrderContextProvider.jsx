import React, { useState, useEffect } from "react";

import orderContext from "./orderContext";
import { useCallback } from "react";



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
    const [isLoggedIn, setisLoggedIn] = useState(false)

    useEffect(() => {
        const fetchAddresses = async () => {
            try {
                const response = await fetch("http://localhost:8000/api/v1/address/getAddresses", {
                    method: "GET",
                    credentials: "include"
                })
                if (!response.ok) {
                    throw new Error("Failed to fetch addresses");
                }
                const data = await response.json();
                console.log(data)
                setAddresses(data.address)
                 
            } catch (error) {
                console.log("Error fetching addresses:", error);
               
            }
        };

        fetchAddresses();
    }, [isLoggedIn]);
    const clearCartData = useCallback(()=>{
        setCheckoutItems([]);
        return localStorage.setItem("checkoutItems", JSON.stringify([]));
    },[])



    return (
        <orderContext.Provider value={{ orders, setorders, checkoutItems, setCheckoutItems, addresses, setAddresses , isLoggedIn, setisLoggedIn, clearCartData }}>
            {children}
        </orderContext.Provider>
    )

}

export default OrderContextProvider
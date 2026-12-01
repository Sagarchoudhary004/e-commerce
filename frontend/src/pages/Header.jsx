import React, { useContext } from "react";
import logo from "../assets/loho.png";
import { FiSearch, FiHeart, FiShoppingCart, FiMenu } from "react-icons/fi";
import { Link } from "react-router-dom";
import CartContext from "../context/CartContext";

export default function Header() {
  const { cartCount } = useContext(CartContext);
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex min-h-14 max-w-[1600px] items-center justify-between gap-2 px-2.5 py-2 sm:min-h-16 sm:gap-5 sm:px-6 lg:px-8">

        {/* Logo */}
        <div className="flex shrink-0 items-center">
          <img
            className="h-auto w-[86px] cursor-pointer sm:w-[140px] lg:w-[170px]"
            src={logo}
            alt="ShopeMate logo"
          />
        </div>

        {/* Search Bar */}
        <div className="flex min-w-0 flex-1 items-center rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1.5 transition
         focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100 sm:max-w-2xl sm:px-4">
          <FiSearch className="shrink-0 text-gray-500" size={18} />

          <input
            type="text"
            placeholder="Search products..."
            className="ml-2 min-w-0 flex-1 bg-transparent text-xs text-gray-800 outline-none placeholder:text-gray-400 sm:text-sm"
          />
        </div>

        {/* Action Icons */}
        
        <div className="flex shrink-0 items-center gap-0.5 sm:gap-3 lg:gap-5">
          <Link
        to="/like">
          <button type="button" aria-label="Wishlist" className="rounded-full p-1.5 text-slate-600 transition hover:bg-blue-50 hover:text-blue-600 sm:p-2">
            <FiHeart size={20} />
          </button>
          </Link>
          <Link 
          to="/cart">
          <button type="button" aria-label="Shopping cart" className="relative rounded-full p-1.5 text-slate-600 transition hover:bg-blue-50 hover:text-blue-600 sm:p-2">
            <FiShoppingCart size={20} />
            {cartCount > 0 && <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-xs font-bold text-white">{cartCount}</span>}
          </button>
          </Link>

          {/* Mobile menu — Sidebar later connect karenge */}
          {/* <button
            type="button"
            aria-label="Open menu"
            className="text-gray-700 transition hover:text-blue-600 lg:hidden"
          >
            <FiMenu size={24} />
          </button> */}

        </div>
      </div>
    </header>
  );
}


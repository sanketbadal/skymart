import React from 'react';
import { ShoppingBag, LogOut, Menu } from 'lucide-react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

export default function Navbar({ onOpenCart }) {
  const cartItems = useSelector((state) => state.cart.items);
  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="border-b border-neutral-800 bg-[#0d0d0d]/90 sticky top-0 z-30 backdrop-blur-md px-4 py-3 flex items-center justify-between">
      <Link to="/home" className="flex items-center gap-2">
        <div className="bg-[#ccff00] text-black p-1.5 rounded-full font-bold flex items-center justify-center w-8 h-8">
          ⚡
        </div>
        <span className="text-xl font-extrabold tracking-tight text-white">SkyMart</span>
      </Link>

      <div className="flex items-center gap-4 text-sm font-medium">
        <Link to="/home" className="text-neutral-300 hover:text-[#ccff00] transition-colors">Home</Link>
        <Link to="/products" className="text-neutral-300 hover:text-[#ccff00] transition-colors">Products</Link>
        <Link to="/about" className="text-neutral-300 hover:text-[#ccff00] transition-colors">About</Link>
      </div>

      <div className="flex items-center gap-3">
        <button 
          onClick={onOpenCart} 
          className="relative p-2.5 rounded-xl border border-neutral-800 bg-neutral-900/80 hover:bg-neutral-800 transition-colors"
        >
          <ShoppingBag className="w-5 h-5 text-neutral-200" />
          {totalCartCount > 0 && (
            <span className="absolute -top-1.5 -right-1.5 bg-[#ccff00] text-black text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
              {totalCartCount}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
}
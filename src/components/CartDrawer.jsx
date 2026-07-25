import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { ShoppingBag, X, Plus, Minus, Trash2 } from 'lucide-react';
import { updateQuantity, removeFromCart } from '../store/cartSlice';

export default function CartDrawer({ isOpen, onClose }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const totalCartValue = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex justify-end">
      <div className="w-full max-w-sm bg-[#121212] h-full p-5 flex flex-col justify-between border-l border-neutral-800">
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-neutral-800">
            <h2 className="text-base font-bold flex items-center gap-2 text-white">
              <ShoppingBag className="w-5 h-5 text-[#ccff00]" /> Your Cart
            </h2>
            <button onClick={onClose} className="text-neutral-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="mt-4 space-y-3 max-h-[65vh] overflow-y-auto pr-1">
            {cartItems.length === 0 ? (
              <div className="text-center py-12 text-neutral-500 text-sm">
                Your cart is empty.
              </div>
            ) : (
              cartItems.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-3 bg-neutral-900 rounded-xl border border-neutral-800">
                  <div className="flex items-center gap-3">
                    <img src={item.image} alt={item.name} className="w-12 h-12 object-cover rounded-lg" />
                    <div>
                      <div className="text-xs font-semibold text-white max-w-[110px] truncate">{item.name}</div>
                      <div className="text-xs text-[#ccff00] font-bold">${item.price.toFixed(2)}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button 
                      onClick={() => dispatch(updateQuantity({ id: item.id, delta: -1 }))}
                      className="p-1 bg-neutral-800 rounded text-neutral-300 hover:text-white"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="text-xs font-bold text-white px-1">{item.quantity}</span>
                    <button 
                      onClick={() => dispatch(updateQuantity({ id: item.id, delta: 1 }))}
                      className="p-1 bg-neutral-800 rounded text-neutral-300 hover:text-white"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                    <button 
                      onClick={() => dispatch(removeFromCart(item.id))}
                      className="p-1 text-red-400 hover:text-red-300 ml-1"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {cartItems.length > 0 && (
          <div className="pt-4 border-t border-neutral-800 space-y-3">
            <div className="flex justify-between text-sm font-bold text-white">
              <span>Total Amount:</span>
              <span className="text-[#ccff00]">${totalCartValue.toFixed(2)}</span>
            </div>
            <button className="w-full bg-[#ccff00] text-black font-bold py-3 rounded-xl hover:bg-[#b8e600] transition-colors text-sm">
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
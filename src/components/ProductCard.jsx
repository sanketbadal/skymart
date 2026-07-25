import React from 'react';
import { Star, Plus } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';

export default function ProductCard({ product, onSelectProduct }) {
  const dispatch = useDispatch();

  const handleCardClick = (e) => {
    // Target button handling to prevent double trigger when clicking Add button
    if (e.target.closest('button')) return;
    if (onSelectProduct) {
      onSelectProduct(product);
    }
  };

  return (
    <div 
      onClick={handleCardClick}
      className="group border border-neutral-800 bg-neutral-900/60 rounded-xl overflow-hidden flex flex-col justify-between hover:border-neutral-700 transition-all duration-300 cursor-pointer"
    >
      <div className="relative h-36 w-full overflow-hidden bg-neutral-800">
        <img 
          src={product.image} 
          alt={product.name} 
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <span className="absolute top-2 left-2 bg-black/70 text-neutral-300 text-[10px] px-2 py-0.5 rounded-full backdrop-blur-sm">
          {product.category}
        </span>
      </div>

      <div className="p-3 space-y-2 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-1 text-amber-400 text-xs font-medium mb-1">
            <Star className="w-3 h-3 fill-amber-400" />
            <span>{product.rating}</span>
          </div>
          <h3 className="text-xs font-semibold line-clamp-2 text-neutral-200 group-hover:text-[#ccff00] transition-colors">
            {product.name}
          </h3>
        </div>

        <div className="flex items-center justify-between pt-2">
          <span className="text-sm font-extrabold text-[#ccff00]">${product.price.toFixed(2)}</span>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              dispatch(addToCart(product));
            }}
            className="text-xs bg-neutral-800 hover:bg-[#ccff00] hover:text-black text-white px-2.5 py-1.5 rounded-lg font-semibold transition-colors flex items-center gap-1"
          >
            <Plus className="w-3 h-3" /> Add
          </button>
        </div>
      </div>
    </div>
  );
}
import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Star, 
  ShoppingBag, 
  X, 
  Plus, 
  Minus, 
  Trash2, 
  SlidersHorizontal 
} from 'lucide-react';

// Sample Products Data
const ALL_PRODUCTS = [
  { id: '1', name: 'Professional Camera Lens', category: 'electronics', price: 599.99, rating: 4.9, image: 'https://images.unsplash.com/photo-1617005082133-548c4dd27f35?w=500' },
  { id: '2', name: 'Ergonomic Office Chair', category: 'furniture', price: 199.99, rating: 4.8, image: 'https://images.unsplash.com/photo-1580481072645-022f9a6d1290?w=500' },
  { id: '3', name: '4K Ultra HD Monitor', category: 'electronics', price: 349.99, rating: 4.7, image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500' },
  { id: '4', name: 'Aromatherapy Essential Oil Diffuser', category: 'home', price: 49.99, rating: 4.6, image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=500' },
  { id: '5', name: 'Mechanical Keyboard', category: 'electronics', price: 149.99, rating: 4.8, image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500' },
  { id: '6', name: 'Wireless Bluetooth Headphones', category: 'electronics', price: 99.99, rating: 4.5, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500' },
  { id: '7', name: 'Smart Watch Series 5', category: 'accessories', price: 299.99, rating: 4.7, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500' },
  { id: '8', name: 'Comfortable Cotton T-Shirt', category: 'clothing', price: 24.99, rating: 4.3, image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=500' },
  { id: '9', name: 'Stainless Steel Water Bottle', category: 'sports', price: 34.99, rating: 4.6, image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500' },
];

const CATEGORIES = ['all', 'electronics', 'clothing', 'furniture', 'home', 'sports', 'accessories'];

export default function ProductPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('default');
  const [maxPrice, setMaxPrice] = useState(600);
  
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Filter Logic
  const filteredProducts = ALL_PRODUCTS.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesPrice = product.price <= maxPrice;
    return matchesSearch && matchesCategory && matchesPrice;
  }).sort((a, b) => {
    if (sortBy === 'lowToHigh') return a.price - b.price;
    if (sortBy === 'highToLow') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0;
  });

  // Cart Handlers
  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalCartValue = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#0d0d0d] text-white font-sans flex flex-col justify-between">
      <div>
        {/* NAVBAR */}
        <nav className="border-b border-neutral-800 bg-[#0d0d0d]/90 sticky top-0 z-30 backdrop-blur-md px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-[#ccff00] text-black p-1.5 rounded-full font-bold flex items-center justify-center w-8 h-8">
              ⚡
            </div>
            <span className="text-xl font-extrabold tracking-tight">SkyMart</span>
          </div>

          <button 
            onClick={() => setIsCartOpen(true)} 
            className="relative p-2.5 rounded-xl border border-neutral-800 bg-neutral-900/80 hover:bg-neutral-800 transition-colors"
          >
            <ShoppingBag className="w-5 h-5 text-neutral-200" />
            {totalCartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-[#ccff00] text-black text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {totalCartCount}
              </span>
            )}
          </button>
        </nav>

        <main className="max-w-6xl mx-auto px-4 py-8 space-y-6">
          
          {/* PAGE TITLE & SEARCH */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold">All Products</h1>
              <p className="text-xs text-neutral-400 mt-1">Explore our entire catalogue of premium items.</p>
            </div>

            {/* SEARCH BAR */}
            <div className="relative w-full md:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-neutral-900 border border-neutral-800 rounded-xl pl-9 pr-4 py-2 text-xs text-white focus:outline-none focus:border-[#ccff00] transition-colors"
              />
            </div>
          </div>

          {/* FILTERS & SORTING ROW */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 border border-neutral-800 bg-neutral-900/40 rounded-xl">
            
            {/* CATEGORY PILLS */}
            <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0 scrollbar-none">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize whitespace-nowrap transition-colors ${
                    selectedCategory === cat
                      ? 'bg-[#ccff00] text-black'
                      : 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* PRICE & SORT OPTIONS */}
            <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
              {/* Max Price Slider */}
              <div className="flex items-center gap-2 text-xs text-neutral-400">
                <span>Max: ${maxPrice}</span>
                <input
                  type="range"
                  min="20"
                  max="600"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="accent-[#ccff00] w-24 cursor-pointer"
                />
              </div>

              {/* Sort Dropdown */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-neutral-800 border border-neutral-700 rounded-lg px-3 py-1.5 text-xs text-neutral-200 outline-none focus:border-[#ccff00]"
              >
                <option value="default">Sort by: Default</option>
                <option value="lowToHigh">Price: Low to High</option>
                <option value="highToLow">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>

          {/* PRODUCT GRID */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  onClick={() => setSelectedProduct(product)}
                  className="group border border-neutral-800 bg-neutral-900/60 rounded-xl overflow-hidden flex flex-col justify-between hover:border-neutral-700 transition-all cursor-pointer"
                >
                  <img src={product.image} alt={product.name} className="h-36 w-full object-cover" />
                  <div className="p-3 space-y-2 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-[10px] text-neutral-400 uppercase tracking-wider mb-1">
                        <span>{product.category}</span>
                        <span className="flex items-center gap-0.5 text-amber-400 font-bold">
                          <Star className="w-3 h-3 fill-amber-400" /> {product.rating}
                        </span>
                      </div>
                      <h3 className="text-xs font-semibold line-clamp-2 text-neutral-200">{product.name}</h3>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <span className="text-xs font-extrabold text-[#ccff00]">${product.price.toFixed(2)}</span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          addToCart(product);
                        }}
                        className="text-[10px] bg-neutral-800 hover:bg-[#ccff00] hover:text-black text-white px-2.5 py-1 rounded transition-colors font-bold"
                      >
                        + Add
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 text-neutral-500 text-sm">
              No products found matching your filters.
            </div>
          )}

        </main>
      </div>

      {/* FOOTER */}
      <footer className="border-t border-neutral-800 py-6 text-center text-xs text-neutral-500 mt-12">
        SkyMart • © 2026 SkyMart
      </footer>

      {/* CART DRAWER */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex justify-end">
          <div className="w-full max-w-sm bg-[#121212] h-full p-5 flex flex-col justify-between border-l border-neutral-800">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-neutral-800">
                <h2 className="text-base font-bold flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-[#ccff00]" /> Your Cart
                </h2>
                <button onClick={() => setIsCartOpen(false)} className="text-neutral-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-4 space-y-3 max-h-[60vh] overflow-y-auto">
                {cart.length === 0 ? (
                  <div className="text-center py-12 text-neutral-500 text-sm">
                    Cart is empty. Go shop something cool!
                  </div>
                ) : (
                  cart.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-3 bg-neutral-900 rounded-xl border border-neutral-800">
                      <div className="flex items-center gap-3">
                        <img src={item.image} alt={item.name} className="w-12 h-12 object-cover rounded-lg" />
                        <div>
                          <div className="text-xs font-semibold max-w-[120px] truncate">{item.name}</div>
                          <div className="text-xs text-[#ccff00] font-bold">${item.price.toFixed(2)}</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => updateQuantity(item.id, -1)}
                          className="p-1 bg-neutral-800 rounded text-neutral-300 hover:text-white"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, 1)}
                          className="p-1 bg-neutral-800 rounded text-neutral-300 hover:text-white"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                        <button 
                          onClick={() => removeFromCart(item.id)}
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

            {cart.length > 0 && (
              <div className="pt-4 border-t border-neutral-800 space-y-3">
                <div className="flex justify-between text-sm font-bold">
                  <span>Total Amount:</span>
                  <span className="text-[#ccff00]">${totalCartValue.toFixed(2)}</span>
                </div>
                <button className="w-full bg-[#ccff00] text-black font-bold py-3 rounded-xl hover:bg-[#b8e600] transition-colors text-sm">
                  Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* PRODUCT DETAILS MODAL */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#121212] border border-neutral-800 w-full max-w-md rounded-2xl p-5 relative space-y-4">
            <button 
              onClick={() => setSelectedProduct(null)} 
              className="absolute top-4 right-4 text-neutral-400 hover:text-white p-1 rounded-lg bg-neutral-900 border border-neutral-800"
            >
              <X className="w-5 h-5" />
            </button>

            <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-48 object-cover rounded-xl border border-neutral-800" />

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#ccff00] uppercase tracking-wider">{selectedProduct.category}</span>
                <div className="flex items-center gap-1 text-amber-400 text-xs font-medium">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  <span>{selectedProduct.rating}</span>
                </div>
              </div>

              <h2 className="text-lg font-bold text-white">{selectedProduct.name}</h2>
              <p className="text-xs text-neutral-400">
                High quality product curated specifically for your everyday needs.
              </p>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-neutral-800">
              <span className="text-xl font-black text-[#ccff00]">${selectedProduct.price.toFixed(2)}</span>
              <button 
                onClick={() => {
                  addToCart(selectedProduct);
                  setSelectedProduct(null);
                  setIsCartOpen(true);
                }}
                className="bg-[#ccff00] text-black font-bold px-5 py-2.5 rounded-xl hover:bg-[#b8e600] transition-colors text-xs flex items-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" /> Add to Cart
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
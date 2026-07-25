import React, { useState } from 'react';
import { 
  ShoppingBag, 
  LogOut, 
  Menu, 
  ArrowRight, 
  ShieldCheck, 
  Truck, 
  Tag, 
  X, 
  Plus, 
  Minus, 
  Trash2, 
  Star,
  LogIn,
  Search,
  User
} from 'lucide-react';

// Sample Data
const PRODUCTS = [
  { id: '1', name: 'Professional Camera Lens', category: 'electronics', price: 599.99, rating: 4.9, isTopRated: true, image: 'https://images.unsplash.com/photo-1617005082133-548c4dd27f35?w=500' },
  { id: '2', name: 'Ergonomic Office Chair', category: 'furniture', price: 199.99, rating: 4.8, isTopRated: true, isNewArrival: true, image: 'https://images.unsplash.com/photo-1580481072645-022f9a6d1290?w=500' },
  { id: '3', name: '4K Ultra HD Monitor', category: 'electronics', price: 349.99, rating: 4.7, isTopRated: true, image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500' },
  { id: '4', name: 'Aromatherapy Essential Oil Diffuser', category: 'home', price: 49.99, rating: 4.6, isTopRated: true, image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=500' },
  { id: '5', name: 'Mechanical Keyboard', category: 'electronics', price: 149.99, rating: 4.8, isTopRated: true, image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500' },
  { id: '6', name: 'Wireless Bluetooth Headphones', category: 'electronics', price: 99.99, rating: 4.5, isNewArrival: true, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500' },
  { id: '7', name: 'Smart Watch Series 5', category: 'accessories', price: 299.99, rating: 4.7, isNewArrival: true, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500' },
  { id: '8', name: 'Comfortable Cotton T-Shirt', category: 'clothing', price: 24.99, rating: 4.3, isNewArrival: true, image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=500' },
  { id: '9', name: 'Stainless Steel Water Bottle', category: 'sports', price: 34.99, rating: 4.6, isNewArrival: true, image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500' },
];

const CATEGORIES = ['all', 'electronics', 'clothing', 'furniture', 'home', 'sports', 'accessories'];

export default function App() {
  // Navigation State: 'home' | 'products' | 'about'
  const [currentPage, setCurrentPage] = useState('home');

  const [userName, setUserName] = useState('Sanket Pradhan');
  const [isLoginPage, setIsLoginPage] = useState(false);
  const [inputName, setInputName] = useState('');
  
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Products Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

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

  // Login Handler
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (inputName.trim()) {
      setUserName(inputName.trim());
      setIsLoginPage(false);
    }
  };

  if (isLoginPage) {
    return (
      <div className="min-h-screen bg-[#0d0d0d] text-white flex items-center justify-center p-4">
        <div className="w-full max-w-md border border-neutral-800 bg-neutral-900/60 p-8 rounded-2xl space-y-6 shadow-2xl">
          <div className="text-center space-y-2">
            <div className="bg-[#ccff00] text-black w-12 h-12 rounded-2xl flex items-center justify-center mx-auto text-xl font-black">⚡</div>
            <h1 className="text-2xl font-black tracking-tight">Welcome to SkyMart</h1>
            <p className="text-xs text-neutral-400">Enter your name to login</p>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-neutral-300">Your Name</label>
              <input 
                type="text" 
                placeholder="e.g. Abc, Sanket, Alex" 
                value={inputName}
                onChange={(e) => setInputName(e.target.value)}
                required
                className="w-full bg-neutral-800 border border-neutral-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#ccff00]"
              />
            </div>

            <button type="submit" className="w-full bg-[#ccff00] text-black font-bold py-3 rounded-xl hover:bg-[#b8e600] text-sm flex items-center justify-center gap-2">
              <LogIn className="w-4 h-4" /> Sign In
            </button>
          </form>

          {/* CHANGED: Replaced AI names with realistic human demo accounts */}
          <div className="pt-2 border-t border-neutral-800 text-center space-y-2">
            <p className="text-[11px] text-neutral-500">Quick Test Accounts:</p>
            <div className="flex justify-center gap-2">
              <button onClick={() => { setUserName('Abc'); setIsLoginPage(false); }} className="text-xs border border-neutral-700 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 px-3 py-1.5 rounded-lg flex items-center gap-1">
                <User className="w-3 h-3 text-[#ccff00]" /> Abc
              </button>
              <button onClick={() => { setUserName('Sanket Pradhan'); setIsLoginPage(false); }} className="text-xs border border-neutral-700 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 px-3 py-1.5 rounded-lg">
                Sanket Pradhan
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Product Filtered List
  const filteredProducts = PRODUCTS.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-[#0d0d0d] text-white font-sans flex flex-col justify-between">
      <div>
        {/* NAVBAR WITH PAGE NAVIGATION */}
        <nav className="border-b border-neutral-800 bg-[#0d0d0d]/90 sticky top-0 z-30 backdrop-blur-md px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => setCurrentPage('home')}>
              <div className="bg-[#ccff00] text-black p-1.5 rounded-full font-bold flex items-center justify-center w-8 h-8">⚡</div>
              <span className="text-xl font-extrabold tracking-tight">SkyMart</span>
            </div>

            {/* PAGE LINKS */}
            <div className="hidden sm:flex items-center gap-2">
              <button 
                onClick={() => setCurrentPage('home')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                  currentPage === 'home' ? 'bg-[#ccff00] text-black' : 'text-neutral-400 hover:text-white'
                }`}
              >
                Home
              </button>
              <button 
                onClick={() => setCurrentPage('products')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                  currentPage === 'products' ? 'bg-[#ccff00] text-black' : 'text-neutral-400 hover:text-white'
                }`}
              >
                Products
              </button>
              <button 
                onClick={() => setCurrentPage('about')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                  currentPage === 'about' ? 'bg-[#ccff00] text-black' : 'text-neutral-400 hover:text-white'
                }`}
              >
                About
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3">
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

            <button 
              onClick={() => setIsLoginPage(true)}
              title="Change User / Login"
              className="p-2.5 rounded-xl border border-neutral-800 bg-neutral-900/80 hover:bg-neutral-800 transition-colors text-neutral-200"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </nav>

        {/* MOBILE NAVIGATION BAR */}
        <div className="flex sm:hidden border-b border-neutral-800 bg-neutral-950 p-2 justify-around">
          <button onClick={() => setCurrentPage('home')} className={`text-xs font-bold px-3 py-1 rounded-md ${currentPage === 'home' ? 'bg-[#ccff00] text-black' : 'text-neutral-400'}`}>Home</button>
          <button onClick={() => setCurrentPage('products')} className={`text-xs font-bold px-3 py-1 rounded-md ${currentPage === 'products' ? 'bg-[#ccff00] text-black' : 'text-neutral-400'}`}>Products</button>
          <button onClick={() => setCurrentPage('about')} className={`text-xs font-bold px-3 py-1 rounded-md ${currentPage === 'about' ? 'bg-[#ccff00] text-black' : 'text-neutral-400'}`}>About</button>
        </div>

        {/* --- PAGE 1: HOME PAGE --- */}
        {currentPage === 'home' && (
          <main className="max-w-4xl mx-auto px-4 py-6 space-y-8">
            <div className="rounded-2xl border border-neutral-800 bg-gradient-to-r from-neutral-900 via-neutral-900/90 to-neutral-950 p-6 sm:p-8 space-y-4">
              <span className="text-xs font-semibold text-neutral-400">Good evening 👋</span>
              <h1 className="text-2xl sm:text-4xl font-extrabold">Welcome back, <br /><span className="text-[#ccff00]">{userName}!</span></h1>
              <p className="text-xs sm:text-sm text-neutral-400">Discover today's picks — hand-curated products across electronics, fashion, and more.</p>
              <button onClick={() => setCurrentPage('products')} className="bg-[#ccff00] text-black font-bold px-5 py-2.5 rounded-xl text-xs sm:text-sm flex items-center gap-2">
                Shop Now <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div onClick={() => setIsCartOpen(true)} className="border border-neutral-800 bg-neutral-900/40 p-4 rounded-xl cursor-pointer">
                <div className="text-xl font-black text-[#ccff00]">{totalCartCount}</div>
                <div className="text-xs font-bold text-neutral-200">Cart Items</div>
              </div>
              <div onClick={() => setIsCartOpen(true)} className="border border-neutral-800 bg-neutral-900/40 p-4 rounded-xl cursor-pointer">
                <div className="text-xl font-black text-[#ccff00]">${totalCartValue.toFixed(2)}</div>
                <div className="text-xs font-bold text-neutral-200">Cart Value</div>
              </div>
            </div>

            {/* TOP RATED PREVIEW */}
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-white">Top Rated Products</h2>
                <button onClick={() => setCurrentPage('products')} className="text-xs text-[#ccff00] font-semibold hover:underline">View All</button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {PRODUCTS.filter(p => p.isTopRated).slice(0, 4).map((product) => (
                  <div key={product.id} onClick={() => setSelectedProduct(product)} className="border border-neutral-800 bg-neutral-900/60 rounded-xl overflow-hidden p-2.5 cursor-pointer space-y-2">
                    <img src={product.image} alt={product.name} className="h-28 w-full object-cover rounded-lg" />
                    <h3 className="text-xs font-semibold truncate text-neutral-200">{product.name}</h3>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold text-[#ccff00]">${product.price.toFixed(2)}</span>
                      <button onClick={(e) => { e.stopPropagation(); addToCart(product); }} className="text-[10px] bg-neutral-800 hover:bg-[#ccff00] hover:text-black text-white px-2 py-1 rounded font-bold">+ Add</button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </main>
        )}

        {/* --- PAGE 2: PRODUCTS PAGE --- */}
        {currentPage === 'products' && (
          <main className="max-w-5xl mx-auto px-4 py-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-extrabold">All Products</h1>
                <p className="text-xs text-neutral-400">Browse through our entire store collection</p>
              </div>

              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-xl pl-9 pr-4 py-2 text-xs text-white focus:outline-none focus:border-[#ccff00]"
                />
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize whitespace-nowrap ${
                    selectedCategory === cat ? 'bg-[#ccff00] text-black' : 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {filteredProducts.map((product) => (
                <div key={product.id} onClick={() => setSelectedProduct(product)} className="border border-neutral-800 bg-neutral-900/60 rounded-xl overflow-hidden p-3 cursor-pointer space-y-2 flex flex-col justify-between">
                  <img src={product.image} alt={product.name} className="h-32 w-full object-cover rounded-lg" />
                  <div className="space-y-1">
                    <span className="text-[10px] text-[#ccff00] uppercase font-bold">{product.category}</span>
                    <h3 className="text-xs font-semibold line-clamp-2 text-neutral-200">{product.name}</h3>
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-xs font-extrabold text-[#ccff00]">${product.price.toFixed(2)}</span>
                    <button onClick={(e) => { e.stopPropagation(); addToCart(product); }} className="text-[10px] bg-neutral-800 hover:bg-[#ccff00] hover:text-black text-white px-2.5 py-1 rounded font-bold">+ Add</button>
                  </div>
                </div>
              ))}
            </div>
          </main>
        )}

        {/* --- PAGE 3: ABOUT PAGE --- */}
        {currentPage === 'about' && (
          <main className="max-w-3xl mx-auto px-4 py-12 space-y-8">
            <div className="text-center space-y-3">
              <div className="bg-[#ccff00] text-black p-3 rounded-2xl w-12 h-12 flex items-center justify-center mx-auto text-2xl font-black">⚡</div>
              <h1 className="text-3xl font-extrabold">About SkyMart</h1>
              <p className="text-sm text-neutral-400 max-w-md mx-auto">SkyMart is a modern e-commerce web application built for lightning-fast shopping experiences.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6">
              <div className="border border-neutral-800 bg-neutral-900/40 p-5 rounded-xl space-y-2 text-center">
                <Truck className="w-6 h-6 text-[#ccff00] mx-auto" />
                <h3 className="text-sm font-bold">Fast Delivery</h3>
                <p className="text-xs text-neutral-500">Quick dispatch with real-time tracking.</p>
              </div>
              <div className="border border-neutral-800 bg-neutral-900/40 p-5 rounded-xl space-y-2 text-center">
                <ShieldCheck className="w-6 h-6 text-[#ccff00] mx-auto" />
                <h3 className="text-sm font-bold">Secure Shopping</h3>
                <p className="text-xs text-neutral-500">Safe payments and encrypted user data.</p>
              </div>
              <div className="border border-neutral-800 bg-neutral-900/40 p-5 rounded-xl space-y-2 text-center">
                <Tag className="w-6 h-6 text-[#ccff00] mx-auto" />
                <h3 className="text-sm font-bold">Best Deals</h3>
                <p className="text-xs text-neutral-500">Hand-curated products at optimal prices.</p>
              </div>
            </div>
          </main>
        )}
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
                  <div className="text-center py-12 text-neutral-500 text-sm">Cart is empty.</div>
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
                        <button onClick={() => updateQuantity(item.id, -1)} className="p-1 bg-neutral-800 rounded text-neutral-300"><Minus className="w-3 h-3" /></button>
                        <span className="text-xs font-bold">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)} className="p-1 bg-neutral-800 rounded text-neutral-300"><Plus className="w-3 h-3" /></button>
                        <button onClick={() => removeFromCart(item.id)} className="p-1 text-red-400 ml-1"><Trash2 className="w-3 h-3" /></button>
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
            <button onClick={() => setSelectedProduct(null)} className="absolute top-4 right-4 text-neutral-400 hover:text-white p-1 rounded-lg bg-neutral-900 border border-neutral-800">
              <X className="w-5 h-5" />
            </button>
            <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-48 object-cover rounded-xl border border-neutral-800" />
            <div className="space-y-2">
              <span className="text-xs font-semibold text-[#ccff00] uppercase">{selectedProduct.category}</span>
              <h2 className="text-lg font-bold text-white">{selectedProduct.name}</h2>
              <p className="text-xs text-neutral-400">High quality product curated specifically for your everyday needs.</p>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-neutral-800">
              <span className="text-xl font-black text-[#ccff00]">${selectedProduct.price.toFixed(2)}</span>
              <button 
                onClick={() => { addToCart(selectedProduct); setSelectedProduct(null); setIsCartOpen(true); }}
                className="bg-[#ccff00] text-black font-bold px-5 py-2.5 rounded-xl text-xs flex items-center gap-2"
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
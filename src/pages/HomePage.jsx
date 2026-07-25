import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../store/authSlice';
import { useNavigate } from 'react-router-dom';

export default function HomePage() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Agar user name na mile toh fallback "Guest"
  const userName = user?.name || 'Guest';

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-[#0d0d0d] text-white font-sans flex flex-col justify-between">
      <div>
        {/* NAVBAR (Pass logout to action button) */}
        <Navbar onOpenCart={() => setIsCartOpen(true)} onLogout={handleLogout} />

        <main className="max-w-4xl mx-auto px-4 py-6 space-y-10">
          
          {/* WELCOME BANNER WITH DYNAMIC NAME */}
          <div className="rounded-2xl border border-neutral-800 bg-gradient-to-r from-neutral-900 via-neutral-900/90 to-neutral-950 p-6 sm:p-8 relative overflow-hidden space-y-4">
            <div className="space-y-1">
              <span className="text-xs font-semibold text-neutral-400 flex items-center gap-1">
                Good evening 👋
              </span>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                Welcome back, <br />
                <span className="text-[#ccff00]">{userName}!</span>
              </h1>
            </div>
            
            {/* Rest of HomePage code remains the same */}
          </div>
          
        </main>
      </div>
    </div>
  );
}
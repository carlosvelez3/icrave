import { useState } from 'react';
import { X } from 'lucide-react';

interface BannerNavProps {
  onNavigate: (page: string) => void;
}

export default function BannerNav({ onNavigate }: BannerNavProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'menu', label: 'Menu' },
    { id: 'about', label: 'About' },
    { id: 'blog', label: 'Blog' },
    { id: 'contact', label: 'Visit Us' }
  ];

  const handleNavigate = (page: string) => {
    onNavigate(page);
    setIsMenuOpen(false);
  };

  return (
    <div className="absolute top-0 left-0 right-0 z-20 flex justify-center pt-8 md:pt-12">
      <div className="relative">
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="group cursor-pointer"
        >
          <h1
            className="text-6xl md:text-8xl lg:text-9xl text-white font-bold tracking-wide transition-all duration-300 group-hover:scale-105 group-hover:drop-shadow-[0_0_20px_rgba(251,191,36,0.6)]"
            style={{
              fontFamily: "'Marck Script', cursive",
              textShadow: '0 4px 20px rgba(0, 0, 0, 0.8), 0 0 40px rgba(251, 191, 36, 0.3)',
              filter: 'drop-shadow(0 2px 10px rgba(251, 191, 36, 0.5))'
            }}
          >
            iCrave Café
          </h1>
        </button>

        {isMenuOpen && (
          <>
            <div
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30"
              onClick={() => setIsMenuOpen(false)}
            />
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-4 z-40 animate-in fade-in slide-in-from-top-4 duration-300">
              <div className="bg-gradient-to-br from-stone-900 via-stone-800 to-amber-900 rounded-2xl shadow-2xl border border-amber-700/30 overflow-hidden backdrop-blur-md">
                <div className="p-6 space-y-2 min-w-[280px]">
                  <button
                    onClick={() => setIsMenuOpen(false)}
                    className="absolute top-4 right-4 text-amber-100 hover:text-white transition-colors"
                  >
                    <X className="h-5 w-5" />
                  </button>
                  {navLinks.map((link, index) => (
                    <button
                      key={link.id}
                      onClick={() => handleNavigate(link.id)}
                      className="block w-full text-left px-6 py-3 text-white hover:bg-amber-700/30 rounded-lg transition-all duration-200 hover:translate-x-1 font-medium text-lg"
                      style={{
                        animationDelay: `${index * 50}ms`
                      }}
                    >
                      {link.label}
                    </button>
                  ))}
                  <div className="pt-4 mt-4 border-t border-amber-700/30">
                    <button
                      onClick={() => window.open('https://www.clover.com/online-ordering/icrave-cafe-batesburgleesville', '_blank')}
                      className="w-full px-6 py-3 bg-gradient-to-r from-amber-600 to-amber-700 text-white rounded-lg font-semibold hover:from-amber-700 hover:to-amber-800 transition-all duration-200 hover:scale-105 shadow-lg"
                    >
                      Order Online
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

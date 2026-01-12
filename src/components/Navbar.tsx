import { useState } from 'react';
import { Menu, X, Coffee } from 'lucide-react';
import Button from './Button';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  transparent?: boolean;
}

export default function Navbar({ currentPage, onNavigate, transparent = false }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'menu', label: 'Menu' },
    { id: 'about', label: 'About' },
    { id: 'blog', label: 'Blog' },
    { id: 'contact', label: 'Visit' }
  ];

  return (
    <nav className={`${transparent ? 'bg-transparent absolute w-full' : 'bg-white shadow-md sticky'} top-0 z-50`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <button
            onClick={() => onNavigate('home')}
            className={`flex items-center gap-2 ${transparent ? 'text-white hover:text-amber-400' : 'text-stone-900 hover:text-amber-700'} transition-colors group`}
          >
            <Coffee className={`h-8 w-8 ${transparent ? 'text-amber-400' : 'text-amber-700'} group-hover:scale-110 transition-transform`} />
            <span className="text-2xl font-bold tracking-tight">iCrave Café</span>
          </button>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <button
                key={link.id}
                onClick={() => onNavigate(link.id)}
                className={`text-base font-medium transition-colors relative group ${
                  currentPage === link.id
                    ? transparent ? 'text-amber-400' : 'text-amber-700'
                    : transparent ? 'text-white hover:text-amber-400' : 'text-stone-700 hover:text-amber-700'
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1 left-0 w-full h-0.5 ${transparent ? 'bg-amber-400' : 'bg-amber-700'} transition-transform origin-left ${
                    currentPage === link.id ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </button>
            ))}
            <Button variant="primary" size="sm" onClick={() => window.open('https://www.clover.com/online-ordering/icrave-cafe-batesburgleesville', '_blank')}>
              Order Online
            </Button>
          </div>

          <button
            className={`md:hidden p-2 ${transparent ? 'text-white hover:text-amber-400' : 'text-stone-700 hover:text-amber-700'} transition-colors`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className={`md:hidden border-t ${transparent ? 'border-white/20 bg-stone-900/95 backdrop-blur-md' : 'border-stone-200 bg-white'}`}>
          <div className="px-4 py-6 space-y-4">
            {navLinks.map(link => (
              <button
                key={link.id}
                onClick={() => {
                  onNavigate(link.id);
                  setIsMenuOpen(false);
                }}
                className={`block w-full text-left px-4 py-3 rounded-lg font-medium transition-colors ${
                  currentPage === link.id
                    ? transparent ? 'bg-amber-700/20 text-amber-400' : 'bg-amber-50 text-amber-700'
                    : transparent ? 'text-white hover:bg-white/10' : 'text-stone-700 hover:bg-stone-50'
                }`}
              >
                {link.label}
              </button>
            ))}
            <Button
              variant="primary"
              size="md"
              className="w-full"
              onClick={() => window.open('https://www.clover.com/online-ordering/icrave-cafe-batesburgleesville', '_blank')}
            >
              Order Online
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}

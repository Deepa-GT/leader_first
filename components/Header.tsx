
import React, { useState, useEffect } from 'react';
import { MenuIcon, CloseIcon } from './icons/Icons';

interface HeaderProps {
  onNavigate: (page: string, category?: string) => void;
  currentUser: string | null;
  onLogout: () => void;
}

const adminEmails = ['abcd@gmail.com', 'defg@gmail.com'];

const Header: React.FC<HeaderProps> = ({ onNavigate, currentUser, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const isUserAdmin = currentUser ? adminEmails.includes(currentUser) : false;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleNav = (page: string, e: React.MouseEvent, category?: string) => {
    e.preventDefault();
    onNavigate(page, category);
    setIsMenuOpen(false);
  };
  
  const handleLogoutClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onLogout();
    setIsMenuOpen(false);
  }

  const navLinks = (
    <>
       <a href="#" onClick={(e) => handleNav('blog', e, 'Leadership')} className="py-2 hover:text-gray-500 transition-colors">Leadership</a>
       <a href="#" onClick={(e) => handleNav('community', e)} className="py-2 hover:text-gray-500 transition-colors">Community</a>
       <a href="#" onClick={(e) => handleNav('perks', e)} className="py-2 hover:text-gray-500 transition-colors">Perks</a>
       <a href="#" onClick={(e) => handleNav('blog', e)} className="py-2 hover:text-gray-500 transition-colors">Blog</a>
       <a href="#" onClick={(e) => handleNav('faq', e)} className="py-2 hover:text-gray-500 transition-colors">FAQ</a>
    </>
  );

  const authLinksDesktop = currentUser ? (
    <div className="hidden lg:flex items-center space-x-6">
      {isUserAdmin && (
         <a href="#" onClick={(e) => handleNav('upload-article', e)} className="text-brand-dark hover:text-gray-500 font-medium transition-colors">Upload Article</a>
      )}
      <a href="#" onClick={handleLogoutClick} className="bg-brand-dark text-white px-6 py-2 rounded-md hover:bg-gray-800 transition-colors font-semibold text-sm">
        Logout
      </a>
    </div>
  ) : (
    <div className="hidden lg:flex items-center space-x-6">
      <a href="#" onClick={(e) => handleNav('login', e)} className="text-brand-dark hover:text-gray-500 font-medium transition-colors">Login</a>
      <a href="#" onClick={(e) => handleNav('apply', e)} className="bg-brand-dark text-white px-6 py-2 rounded-md hover:bg-gray-800 transition-colors font-semibold text-sm">
        Sign Up
      </a>
    </div>
  );

  const authLinksMobile = currentUser ? (
    <>
      {isUserAdmin && (
        <a href="#" onClick={(e) => handleNav('upload-article', e)} className="text-brand-dark hover:text-gray-500 font-medium pt-4">Upload Article</a>
      )}
      <a href="#" onClick={handleLogoutClick} className="bg-brand-dark text-white px-6 py-3 rounded-md hover:bg-gray-800 transition-colors font-semibold mt-2">
        Logout
      </a>
    </>
  ) : (
    <>
      <a href="#" onClick={(e) => handleNav('login', e)} className="text-brand-dark hover:text-gray-500 font-medium pt-4">Login</a>
      <a href="#" onClick={(e) => handleNav('apply', e)} className="bg-brand-dark text-white px-6 py-3 rounded-md hover:bg-gray-800 transition-colors font-semibold mt-2">
        Sign Up
      </a>
    </>
  );

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 bg-white transition-shadow duration-300 ${isScrolled ? 'shadow-md' : 'border-b border-gray-200'}`}>
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <div 
            className="text-xl font-bold text-brand-dark font-serif cursor-pointer"
            onClick={(e) => handleNav('home', e)}
          >
            The Leaders First
          </div>

          <nav className="hidden lg:flex items-center space-x-8 text-brand-dark font-medium">
            {navLinks}
          </nav>

          {authLinksDesktop}

          <div className="lg:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-brand-dark" aria-label="Toggle menu">
              {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white shadow-lg">
          <nav className="flex flex-col items-center space-y-4 px-6 py-8 text-brand-dark font-medium">
            {navLinks}
            {authLinksMobile}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;

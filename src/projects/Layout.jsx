import React, { useState } from 'react';
import { Link, Outlet } from 'react-router-dom';
import ChangeHistoryIcon from '@mui/icons-material/ChangeHistory';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';

const Layout = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="flex items-center justify-between px-6 md:px-20 py-5 bg-[#49BBBD] relative z-50">
        <Link to="/first" className="no-underline flex items-center gap-2">
          <div className="relative flex items-center justify-center">
            <ChangeHistoryIcon sx={{ color: '#00FFF0', fontSize: '40px', transform: 'rotate(45deg)' }} />
            <span className="absolute text-white font-bold text-[14px] top-[12px]">TOTC</span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-10">
          <Link to="/home" className="no-underline text-white text-lg hover:opacity-80 transition-opacity">Home</Link>
          <Link to="/courses" className="no-underline text-white text-lg hover:opacity-80 transition-opacity">Courses</Link>
          <Link to="/careers" className="no-underline text-white text-lg hover:opacity-80 transition-opacity">Careers</Link>
          <Link to="/blog" className="no-underline text-white text-lg hover:opacity-80 transition-opacity">Blog</Link>
          <Link to="/aboutUs" className="no-underline text-white text-lg hover:opacity-80 transition-opacity">About Us</Link>
        </nav>

        <div className="hidden lg:flex items-center gap-5">
          <button className="bg-white text-[#5B5B5B] rounded-[40px] px-[35px] py-[10px] text-lg hover:bg-gray-100 transition-colors">Login</button>
          <button className="bg-white/30 text-white rounded-[40px] px-[35px] py-[10px] text-lg hover:bg-white/40 transition-colors">Sign Up</button>
        </div>

        <button 
          className="lg:hidden text-white p-2" 
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <CloseIcon sx={{ fontSize: '32px' }} /> : <MenuIcon sx={{ fontSize: '32px' }} />}
        </button>

        {isMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-[#49BBBD] flex flex-col items-center py-10 gap-6 lg:hidden shadow-xl border-t border-white/10">
            <nav className="flex flex-col items-center gap-6">
              <Link to="/home" onClick={toggleMenu} className="no-underline text-white text-xl font-medium">Home</Link>
              <Link to="/courses" onClick={toggleMenu} className="no-underline text-white text-xl font-medium">Courses</Link>
              <Link to="/careers" onClick={toggleMenu} className="no-underline text-white text-xl font-medium">Careers</Link>
              <Link to="/blog" onClick={toggleMenu} className="no-underline text-white text-xl font-medium">Blog</Link>
              <Link to="/aboutUs" onClick={toggleMenu} className="no-underline text-white text-xl font-medium">About Us</Link>
            </nav>
            <div className="flex flex-col w-full px-10 gap-4 mt-4">
              <button className="bg-white text-[#5B5B5B] rounded-[40px] py-3 text-lg font-semibold w-full">Login</button>
              <button className="bg-white/30 text-white border border-white rounded-[40px] py-3 text-lg font-semibold w-full">Sign Up</button>
            </div>
          </div>
        )}
      </header>

      <main className="flex-grow">
        <Outlet />
      </main>

      <footer className="bg-[#252641] text-white py-12 px-4 flex flex-col items-center">
      <div className="flex items-center justify-center space-x-6 mb-10">
        <div className="flex items-center">
          <div className="relative flex items-center justify-center w-10 h-10 border-2 border-teal-400 rotate-45 mr-3">
            <span className="rotate-[-45deg] font-bold text-xl tracking-tighter">TOTC</span>
          </div>
          <div className="w-[1px] h-10 bg-gray-500 mx-6"></div>
          <div className="text-left">
            <p className="text-lg font-semibold leading-tight">Virtual Class</p>
            <p className="text-lg font-semibold leading-tight">for Zoom</p>
          </div>
        </div>
      </div>

      <div className="text-center mb-10 w-full max-w-md">
        <h3 className="text-xl font-medium text-gray-300 mb-6">
          Subscribe to get our Newsletter
        </h3>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <input
            type="email"
            placeholder="Your Email"
            className="bg-transparent border border-gray-500 rounded-full px-6 py-3 w-full sm:w-72 focus:outline-none focus:border-teal-400 transition-colors"
          />
          <button className="bg-[#49BBBD] hover:bg-[#3da8aa] text-white font-semibold py-3 px-8 rounded-full transition-all">
            Subscribe
          </button>
        </div>
      </div>

      <div className="flex flex-col items-center space-y-4">
        <div className="flex items-center space-x-4 text-gray-400 text-sm">
          <a href="#" className="hover:text-white transition-colors">Careers</a>
          <span>|</span>
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <span>|</span>
          <a href="#" className="hover:text-white transition-colors">Terms & Conditions</a>
          <span>|</span>
          <MenuIcon className="cursor-pointer hover:text-teal-400 transition-colors" fontSize="small" />
        </div>
        
        <p className="text-gray-500 text-sm">
          © 2021 Class Technologies Inc.
        </p>
      </div>
    </footer>
    </div>
  );
};

export default Layout;

import React from 'react';
import { MenuIcon } from './Icons';

interface HeaderProps {
  toggleSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({ toggleSidebar }) => {
  return (
    <header className="flex items-center justify-between p-4 bg-white shadow-md z-30">
      <button onClick={toggleSidebar} className="text-gray-600 focus:outline-none md:hidden">
        <MenuIcon />
      </button>
      <div className="flex-1">
        {/* Can add search bar or other header elements here */}
      </div>
      <div className="flex items-center space-x-4">
        <div className="text-right">
          <p className="font-semibold text-gray-800">John Doe</p>
          <p className="text-sm text-gray-500">Admin</p>
        </div>
        <img
          className="w-10 h-10 rounded-full object-cover"
          src="https://i.pravatar.cc/150?u=u1"
          alt="User Avatar"
        />
      </div>
    </header>
  );
};

export default Header;

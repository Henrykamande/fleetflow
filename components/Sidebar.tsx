
import React from 'react';
import type { View } from '../types';
import { NAV_ITEMS } from '../constants';
import { getIcon, LogoutIcon } from './Icons';

interface SidebarProps {
  currentView: View;
  setCurrentView: (view: View) => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView, isOpen }) => {
  return (
    <aside className={`fixed top-0 left-0 h-full bg-dark text-white flex flex-col z-40 transition-all duration-300 ${isOpen ? 'w-64' : 'w-20'}`}>
      <div className={`flex items-center justify-center h-20 border-b border-gray-700 ${isOpen ? 'px-6' : 'px-0'}`}>
        <span className={`text-2xl font-bold text-secondary transition-all duration-200 ${isOpen ? '' : 'hidden'}`}>FleetFlow</span>
        <span className={`text-3xl font-bold text-secondary transition-all duration-200 ${isOpen ? 'hidden' : ''}`}>F</span>
      </div>
      <nav className="flex-1 mt-4">
        <ul>
          {NAV_ITEMS.map((item) => (
            <li key={item.name} className="px-3 my-1">
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  setCurrentView(item.name);
                }}
                className={`flex items-center p-3 rounded-lg transition-colors ${
                  currentView === item.name
                    ? 'bg-primary text-white'
                    : 'text-gray-400 hover:bg-gray-700 hover:text-white'
                } ${isOpen ? '' : 'justify-center'}`}
              >
                {getIcon(item.name)}
                <span className={`ml-4 transition-opacity duration-200 ${isOpen ? 'opacity-100' : 'opacity-0 hidden'}`}>{item.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="p-3 border-t border-gray-700">
        <a
          href="#"
          className={`flex items-center p-3 rounded-lg text-gray-400 hover:bg-gray-700 hover:text-white ${isOpen ? '' : 'justify-center'}`}
        >
          <LogoutIcon />
          <span className={`ml-4 transition-opacity duration-200 ${isOpen ? 'opacity-100' : 'opacity-0 hidden'}`}>Logout</span>
        </a>
      </div>
    </aside>
  );
};

export default Sidebar;

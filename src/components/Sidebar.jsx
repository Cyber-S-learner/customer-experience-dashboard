import React from 'react';
import { NavLink } from 'react-router-dom';

const LinkItem = ({ to, children }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `block px-4 py-2 rounded-md mb-1 text-sm ${isActive ? 'bg-gray-800 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white'}`
    }
  >
    {children}
  </NavLink>
);

const Sidebar = ({ open = true }) => {
  return (
    <aside
      className={`fixed top-0 left-0 h-screen bg-gray-900 text-white w-64 transform transition-transform duration-200 z-40 ${
        open ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
      }`}
    >
      <div className="h-14 flex items-center px-4 border-b border-gray-800"> 
        <span className="font-semibold">CX Dashboard</span>
      </div>
      <nav className="p-4">
        <LinkItem to="/">Dashboard</LinkItem>
        <LinkItem to="/surveys">Surveys</LinkItem>
        <LinkItem to="/responses">Responses</LinkItem>
      </nav>
    </aside>
  );
};

export default Sidebar;

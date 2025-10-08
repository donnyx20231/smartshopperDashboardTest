
'use client'; // Since it uses state

import { useState } from 'react';

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  const navItems = [
    'General Information',
    'Super Admins',
    'workers Admins',
    'Store Managers',
    'Reports',
    'Team Chat Room',
    'Team Video Room',
    'Services',
    'Settings',
    'Help & Support',
  ];

  return (
    <div
      className={`h-screen bg-purple-900 text-white fixed top-0 left-0 z-50 transition-width duration-300 ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      <div className="p-4">
        <h1 className="text-xl font-bold">ADMINS DASHBOARD</h1>
      </div>
      <nav className="mt-4">
        <ul>
          {navItems.map((item) => (
            <li
              key={item}
              className={`p-2 hover:bg-purple-700 cursor-pointer flex items-center ${
                collapsed ? 'justify-center' : ''
              }`}
            >
              {/* You can add icons here if needed */}
              {!collapsed && <span className="ml-2">{item}</span>}
            </li>
          ))}
        </ul>
      </nav>
      <div className="absolute bottom-4 left-4 flex items-center">
        {!collapsed && (
          <>
            <img
              src="/profile.jpg"
              alt="Profile"
              className="w-8 h-8 rounded-full mr-2"
            />
            <span>Smartshopper</span>
          </>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="ml-2 text-white"
        >
          {collapsed ? '>' : '<'}
        </button>
      </div>
    </div>
  );
}
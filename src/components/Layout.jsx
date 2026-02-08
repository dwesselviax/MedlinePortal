import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Sidebar from './Sidebar';
import JwtPanel from './JwtPanel';
import { useApp } from '../context/AppContext';

export default function Layout() {
  const { sidebarOpen } = useApp();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Fixed Header */}
      <Header />

      {/* Main Content Area */}
      <div className="flex flex-1 pt-16 pb-24">
        {/* Fixed Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <main
          className={`flex-1 overflow-y-auto transition-all duration-300 ${
            sidebarOpen ? 'lg:ml-72' : 'lg:ml-16'
          }`}
        >
          <div className="p-6 max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>

      {/* JWT Panel at Bottom */}
      <JwtPanel />
    </div>
  );
}

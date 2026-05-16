import React, { useState } from "react";
import { X } from "lucide-react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";


export default function MainLayout({ children, currentUserId, onUserChange, onLogoutClick }) {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen w-screen bg-[#FAFAFA] text-gray-800 antialiased font-sans overflow-hidden relative">
      
      {/* 1. Desktop Sidebar Column */}
      <aside className="hidden md:flex h-full shrink-0">
        <Sidebar />
      </aside>

      {/* 2. Mobile Sidebar Drawer Overlay */}
      {isMobileSidebarOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex animate-in fade-in duration-200">
          {/* Dark Backdrop */}
          <div 
            className="absolute inset-0 bg-black/30 backdrop-blur-xs" 
            onClick={() => setIsMobileSidebarOpen(false)} 
          />
          
          {/* Drawer Content */}
          <div className="relative w-64 max-w-[85%] bg-white h-full shadow-2xl animate-in slide-in-from-left duration-200">
            {/* Close Cross Trigger */}
            <button 
              onClick={() => setIsMobileSidebarOpen(false)} 
              className="absolute top-4 right-4 text-gray-400 p-1 hover:bg-gray-50 rounded"
            >
              <X size={20} />
            </button>
            
            <Sidebar />
          </div>
        </div>
      )}

      {/* 3. Main View Screen Layout */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Navbar with embedded Mobile Menu handler */}
        <Navbar 
          currentUserId={currentUserId} 
          onUserChange={onUserChange} 
          onLogoutClick={onLogoutClick} 
          onMenuClick={() => setIsMobileSidebarOpen(true)} // এখানে ক্লিক করলেই মোবাইল মেনু ড্রয়ার খুলবে
        />

        {/* Core Screen Viewport */}
        <main className="flex-1 overflow-y-auto bg-[#FDFDFD] p-4 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
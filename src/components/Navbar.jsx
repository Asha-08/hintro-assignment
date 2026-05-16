import React, { useState, useRef, useEffect } from "react";
import { Play, ChevronDown, LogOut, Menu } from "lucide-react";

export default function Navbar({ currentUserId, onUserChange, onLogoutClick, onMenuClick }) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // ড্রপডাউনের বাইরে ক্লিক করলে ক্লোজ হওয়ার হ্যান্ডলার
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="bg-white border-b border-gray-100 h-16 flex items-center justify-between px-4 md:px-8 shrink-0 relative z-40">
      
      {/* Left: Hamburger + Title */}
      <div className="flex items-center gap-3">
        {/* Mobile Hamburger Button (Hidden on Desktop) */}
        <button 
          onClick={onMenuClick} 
          className="md:hidden text-gray-600 p-1 hover:bg-gray-50 rounded-lg transition active:scale-95 focus:outline-none"
        >
          <Menu size={22} />
        </button>
        
        <div className="font-bold md:font-semibold text-base md:text-lg text-gray-800">
          Dashboard
        </div>
      </div>
      
      {/* Right: Quick Tools + Profile Dropdown */}
      <div className="flex items-center gap-3">
        {/* Watch Tutorial Button */}
        <button className="hidden sm:flex items-center gap-1.5 border border-gray-200 rounded-lg px-2.5 py-1.5 text-xs font-semibold shadow-2xs hover:bg-gray-50 transition">
          <Play size={10} fill="black" /> Watch Tutorial
        </button>
        
        {/* Quick Assignment Switcher */}
        <select 
          value={currentUserId} 
          onChange={(e) => onUserChange(e.target.value)}
          className="bg-gray-50 border border-gray-200 text-[11px] font-medium rounded p-1 focus:outline-none cursor-pointer"
        >
          <option value="u1">User 1 (Empty)</option>
          <option value="u2">User 2 (Active)</option>
        </select>

        {/* Figma Style Profile Picker & Logout Menu */}
        <div className="relative flex items-center" ref={dropdownRef}>
          <button 
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center gap-1 cursor-pointer focus:outline-none p-1 rounded-lg hover:bg-gray-50 transition"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-400 to-purple-400 border border-gray-200 shadow-2xs shrink-0 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop" 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            </div>
            <ChevronDown size={14} className="text-gray-400" />
          </button>

          {/* Logout Action Popover */}
          {isDropdownOpen && (
            <div className="absolute right-0 top-11 w-32 bg-white border border-gray-100 rounded-lg shadow-xl py-1 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <button 
                onClick={() => {
                  setIsDropdownOpen(false);
                  onLogoutClick();
                }}
                className="w-full text-left px-3 py-2 text-xs font-medium text-gray-600 hover:bg-gray-50 transition flex items-center gap-2"
              >
                <LogOut size={14} className="text-gray-700" /> Log out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
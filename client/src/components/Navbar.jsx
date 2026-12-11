import React from 'react';
import { Search, Bell, Plus, Sparkles, ChevronDown, LogOut } from 'lucide-react';

/**
 * Top Navigation Bar Component
 * Dummy UI template with smooth hover/transition animations and Logout action placeholder.
 */
export default function Navbar({
  onLogoutClick,
  onOpenBookings,
  onOpenCreateModal,
}) {
  return (
    <header className="sticky top-0 z-40 bg-[#12131c]/95 backdrop-blur-md border-b border-slate-800/80 transition-all duration-300">
      {/* Top Row: Brand, Quick Search, Actions & Profile */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div className="flex items-center gap-2.5 cursor-pointer group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-600 to-orange-400 flex items-center justify-center shadow-lg shadow-purple-500/25 transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white">EventVibe</span>
        </div>

        {/* Dummy Quick Search Bar */}
        <div className="hidden md:flex items-center flex-1 max-w-md mx-4">
          <div className="relative w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Search by event, venue, category..."
              className="w-full bg-[#1c1e2d] text-sm text-slate-200 placeholder-slate-400 pl-10 pr-4 py-2 rounded-lg border border-slate-700/60 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-200"
            />
          </div>
        </div>

        {/* Right Controls: Bell, Profile & Logout */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={onOpenBookings}
            className="relative p-2 text-slate-300 hover:text-white bg-[#1c1e2d] hover:bg-[#25283b] rounded-lg border border-slate-700/60 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-orange-500 rounded-full ring-2 ring-[#12131c] animate-pulse" />
          </button>

          {/* Profile Info */}
          <div className="flex items-center gap-2 pl-2 border-l border-slate-800">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"
              alt="Admin Profile"
              className="w-8 h-8 rounded-full object-cover border border-purple-500/50 transition-transform duration-200 hover:scale-105"
            />
            <div className="hidden sm:block text-left leading-tight">
              <p className="text-xs font-semibold text-white">Admin</p>
              <p className="text-[11px] text-slate-400">Alex Carter</p>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
          </div>

          {/* Logout Button */}
          <button
            type="button"
            onClick={onLogoutClick}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-rose-300 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 transition-all duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>

      {/* Sub-Navigation Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-12 flex items-center justify-between text-sm border-t border-slate-800/50">
        <nav className="flex items-center gap-6 overflow-x-auto no-scrollbar">
          <button
            type="button"
            className="py-3 font-medium border-b-2 border-purple-500 text-white whitespace-nowrap transition-colors duration-200 cursor-pointer"
          >
            Explore Events
          </button>

          <button
            type="button"
            onClick={onOpenBookings}
            className="py-3 font-medium border-b-2 border-transparent text-slate-400 hover:text-slate-200 whitespace-nowrap flex items-center gap-1.5 transition-colors duration-200 cursor-pointer"
          >
            <span>My Bookings</span>
            <span className="px-1.5 py-0.5 text-xs rounded-full bg-purple-500/20 text-purple-300">
              3
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenCreateModal}
            className="py-3 font-medium border-b-2 border-transparent text-slate-400 hover:text-slate-200 whitespace-nowrap transition-colors duration-200 cursor-pointer"
          >
            Create Event (Admin)
          </button>

          <button
            type="button"
            className="py-3 font-medium border-b-2 border-transparent text-slate-400 hover:text-slate-200 whitespace-nowrap transition-colors duration-200 cursor-pointer"
          >
            Venues
          </button>

          <button
            type="button"
            className="py-3 font-medium border-b-2 border-transparent text-slate-400 hover:text-slate-200 whitespace-nowrap transition-colors duration-200 cursor-pointer"
          >
            Categories
          </button>
        </nav>

        {/* Primary Add Event CTA */}
        <button
          type="button"
          onClick={onOpenCreateModal}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 shadow-md shadow-purple-600/25 transition-all duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Event
        </button>
      </div>
    </header>
  );
}
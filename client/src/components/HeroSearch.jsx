import React from 'react';
import { Search, MapPin, Calendar, DollarSign, ChevronDown } from 'lucide-react';

/**
 * Hero Banner & Dummy Multi-Field Search Bar
 * Visual layout only — wire your search/filter handlers in homepage.jsx.
 */
export default function HeroSearch() {
  return (
    <section className="relative rounded-2xl overflow-hidden border border-slate-800/80 shadow-2xl transition-all duration-500 hover:border-purple-500/30">
      <div
        className="relative bg-cover bg-center py-14 px-6 sm:px-10 text-center"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(18, 19, 28, 0.65), rgba(18, 19, 28, 0.96)), url('https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=1600&q=80')`,
        }}
      >
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight max-w-2xl mx-auto leading-tight">
          Discover, Book &amp; Experience Unforgettable Events
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-xl mx-auto">
          Search, reserve tickets, and manage event schedules in real-time.
        </p>

        {/* Dummy Search Form Card */}
        <div className="mt-8 max-w-6xl mx-auto bg-[#181a27]/90 backdrop-blur-md p-3.5 rounded-xl border border-slate-700/70 shadow-xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 text-left transition-all duration-300">
          {/* Event Name */}
          <div className="lg:col-span-3">
            <label className="block text-[11px] font-medium text-slate-400 mb-1 ml-1">
              Event Name or Artist
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Event Name or Artist"
                className="w-full bg-[#222536] text-xs text-white placeholder-slate-400 pl-9 pr-3 py-2.5 rounded-lg border border-slate-700/60 focus:outline-none focus:border-purple-500 transition-colors duration-200"
              />
            </div>
          </div>

          {/* Location */}
          <div className="lg:col-span-2">
            <label className="block text-[11px] font-medium text-slate-400 mb-1 ml-1">
              Location
            </label>
            <div className="relative">
              <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Venue / Location"
                className="w-full bg-[#222536] text-xs text-white placeholder-slate-400 pl-9 pr-3 py-2.5 rounded-lg border border-slate-700/60 focus:outline-none focus:border-purple-500 transition-colors duration-200"
              />
            </div>
          </div>

          {/* Category */}
          <div className="lg:col-span-2">
            <label className="block text-[11px] font-medium text-slate-400 mb-1 ml-1">
              Category
            </label>
            <div className="relative">
              <select
                defaultValue="Music, Tech, Sports"
                className="w-full appearance-none bg-[#222536] text-xs text-white px-3 py-2.5 rounded-lg border border-slate-700/60 focus:outline-none focus:border-purple-500 transition-colors duration-200"
              >
                <option>Music, Tech, Sports</option>
                <option>Music</option>
                <option>Tech &amp; Business</option>
                <option>Sports</option>
                <option>Arts &amp; Culture</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* Date Range */}
          <div className="lg:col-span-2">
            <label className="block text-[11px] font-medium text-slate-400 mb-1 ml-1">
              Date Range
            </label>
            <div className="relative">
              <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Date Range"
                className="w-full bg-[#222536] text-xs text-white placeholder-slate-400 pl-9 pr-2 py-2.5 rounded-lg border border-slate-700/60 focus:outline-none focus:border-purple-500 transition-colors duration-200"
              />
            </div>
          </div>

          {/* Price Range */}
          <div className="lg:col-span-2">
            <label className="block text-[11px] font-medium text-slate-400 mb-1 ml-1">
              Price Range
            </label>
            <div className="relative">
              <DollarSign className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <select
                defaultValue="$0 - $200"
                className="w-full appearance-none bg-[#222536] text-xs text-white pl-7 pr-7 py-2.5 rounded-lg border border-slate-700/60 focus:outline-none focus:border-purple-500 transition-colors duration-200"
              >
                <option>$0 - $200</option>
                <option>Free</option>
                <option>$0 - $50</option>
                <option>$51 - $150</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* Search CTA */}
          <div className="lg:col-span-1 flex items-end">
            <button
              type="button"
              className="w-full py-2.5 px-3 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 hover:opacity-95 shadow-lg shadow-purple-600/25 transition-all duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer"
            >
              Search Events
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
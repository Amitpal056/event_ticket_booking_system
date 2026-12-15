import React, { useState } from "react";
import {
  Search,
  MapPin,
  Calendar,
  DollarSign,
  ChevronDown,
} from "lucide-react";
import { API_URL } from "../config/api";

// Collects optional filters and replaces the homepage event list with API results.
export default function HeroSearch({ onSearchResults, onClearFilters }) {
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState("");

  const today = new Date().toISOString().split("T")[0];

  const loadEvents = async (params) => {
    setIsSearching(true);
    setSearchError("");

    try {
      const query = params.toString();
      const response = await fetch(
        `${API_URL}/events/search${query ? `?${query}` : ""}`,
        { method: "GET", credentials: "include" },
      );
      const data = await response.json();
      if (!response.ok)
        throw new Error(data.message || "Could not load events");
      onSearchResults?.(data.events ?? []);
    } catch (error) {
      setSearchError(error.message || "Could not load events");
    } finally {
      setIsSearching(false);
    }
  };

  const handleSearch = async (event) => {
    event.preventDefault();

    // Only include fields the user supplied so each filter can be used independently.
    const formData = new FormData(event.currentTarget);
    const params = new URLSearchParams();
    const name = formData.get("name")?.trim();
    const venue = formData.get("venue")?.trim();
    const startDate = formData.get("startDate");
    const endDate = formData.get("endDate");
    const priceRange = formData.get("priceRange");

    if (name) params.set("name", name);
    if (venue) params.set("venue", venue);
    if (startDate) params.set("startDate", startDate);
    if (endDate) params.set("endDate", endDate);
    if (priceRange) {
      const [minPrice, maxPrice] = priceRange.split(":");
      if (minPrice) params.set("minPrice", minPrice);
      if (maxPrice) params.set("maxPrice", maxPrice);
    }

    await loadEvents(params);
  };

  const handleClearFilters = async (event) => {
    event.currentTarget.form.reset();
    onClearFilters?.();
    await loadEvents(new URLSearchParams());
  };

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

        <form
          onSubmit={handleSearch}
          className="mt-8 max-w-6xl mx-auto bg-[#181a27]/90 backdrop-blur-md p-3.5 rounded-xl border border-slate-700/70 shadow-xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 text-left transition-all duration-300"
        >
          {/* Event Name */}
          <div className="lg:col-span-3">
            <label className="block text-[11px] font-medium text-slate-400 mb-1 ml-1">
              Event Name or Event Code
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
                color="#458ebf"
                strokeWidth={1}
              />
              <input
                type="text"
                name="name"
                placeholder="Event Name or Event Code"
                className="w-full  bg-[#222536] text-xs text-white placeholder-slate-400 pl-9 pr-3 py-2.5 rounded-lg border border-slate-700/60 focus:outline-none focus:border-purple-500 transition-colors duration-200"
              />
            </div>
          </div>

          {/* Location */}
          <div className="lg:col-span-2">
            <label className="block text-[11px] font-medium text-slate-400 mb-1 ml-1">
              Venue
            </label>
            <div className="relative">
              <MapPin
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
                color="#458ebf"
                strokeWidth={1}
              />
              <input
                type="text"
                name="venue"
                placeholder="Venue / Location"
                className="w-full bg-[#222536] text-xs text-white placeholder-slate-400 pl-9 pr-3 py-2.5 rounded-lg border border-slate-700/60 focus:outline-none focus:border-purple-500 transition-colors duration-200"
              />
            </div>
          </div>

          {/* Date Range */}
          <div className="lg:col-span-2">
            <label className="block text-[11px] font-medium text-slate-400 mb-1 ml-1">
              Date from
            </label>
            <div className="relative w-full">
              <svg
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#458ebf]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>

              <input
                type="date"
                name="startDate"
                placeholder="to Date"
                min={today}
                className="w-full rounded-lg border border-slate-700/60 bg-[#222536] py-2.5 pr-2 pl-9 text-xs text-white placeholder-slate-400 transition-colors duration-200 focus:border-purple-500 focus:outline-none [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-0"
              />
            </div>
          </div>

          <div className="lg:col-span-2">
            <label className="block text-[11px] font-medium text-slate-400 mb-1 ml-1">
              To Date
            </label>
            <div className="relative w-full">
              <svg
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#458ebf]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>

              <input
                type="date"
                name="endDate"
                placeholder="to Date"
                min={today}
                className="w-full rounded-lg border border-slate-700/60 bg-[#222536] py-2.5 pr-2 pl-9 text-xs text-white placeholder-slate-400 transition-colors duration-200 focus:border-purple-500 focus:outline-none [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-0"
              />
            </div>
          </div>

          {/* Price Range */}
          <div className="lg:col-span-2">
            <label className="block text-[11px] font-medium text-slate-400 mb-1 ml-1">
              Price Range
            </label>
            <div className="relative">
              <DollarSign
                color="#458ebf"
                strokeWidth={1}
                className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2"
              />
              <select
                name="priceRange"
                defaultValue=""
                className="w-full appearance-none bg-[#222536] text-xs text-white pl-7 pr-7 py-2.5 rounded-lg border border-slate-700/60 focus:outline-none focus:border-purple-500 transition-colors duration-200"
              >
                <option value="">Any price</option>
                <option value="0:100">Up to 100</option>
                <option value="101:500">101 - 500</option>
                <option value="501:1000">501 - 1000</option>
                <option value="1001:">Above 1000</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* Search CTA */}
          <div className="lg:col-span-1 flex items-end">
            <button
              type="submit"
              disabled={isSearching}
              className="w-full py-2.5 px-3 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 hover:opacity-95 shadow-lg shadow-purple-600/25 transition-all duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer"
            >
              {isSearching ? "Searching..." : "Search Events"}
            </button>
          </div>
          <div className="lg:col-span-12 flex justify-end">
            <button
              type="button"
              onClick={handleClearFilters}
              disabled={isSearching}
              className="px-3 py-1.5 bg-gray-600 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-700/70 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Clear filters
            </button>
          </div>
          {searchError && (
            <p role="alert" className="lg:col-span-12 text-sm text-rose-300">
              {searchError}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

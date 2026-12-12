import React from 'react';
import { X } from 'lucide-react';

/**
 * Dummy Admin Event Modal Shell
 */
const  AdminEventModal = ({ isOpen, onClose })=> {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-xs p-4">
      <div className="w-full max-w-md bg-[#1b1d2b] border border-slate-700/80 rounded-2xl p-6 shadow-2xl transition-all duration-300">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <h3 className="text-base font-bold text-white">Event Form (Dummy)</h3>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-4 space-y-3 text-xs">
          <input
            type="text"
            placeholder="Event Name"
            className="w-full bg-[#24273a] text-white px-3 py-2.5 rounded-lg border border-slate-700 focus:outline-none focus:border-purple-500"
          />
          <input
            type="text"
            placeholder="Venue / Location"
            className="w-full bg-[#24273a] text-white px-3 py-2.5 rounded-lg border border-slate-700 focus:outline-none focus:border-purple-500"
          />
          <div className="grid grid-cols-2 gap-3">
            <input
              type="text"
              placeholder="Date"
              className="w-full bg-[#24273a] text-white px-3 py-2.5 rounded-lg border border-slate-700 focus:outline-none focus:border-purple-500"
            />
            <input
              type="text"
              placeholder="Price"
              className="w-full bg-[#24273a] text-white px-3 py-2.5 rounded-lg border border-slate-700 focus:outline-none focus:border-purple-500"
            />
          </div>
        </div>

        <div className="mt-5 flex justify-end gap-2 text-xs">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:opacity-95 transition-all active:scale-95 cursor-pointer"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

export default AdminEventModal;
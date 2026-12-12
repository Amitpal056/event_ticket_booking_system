import React from 'react';
import { X } from 'lucide-react';

/**
 * Dummy My Bookings Quick View Panel
 */
const  MyBookingsDrawer =({ isOpen, onClose }) => {
  if (!isOpen) return null;

  
  const dummyBookings = [
    {
      id: 1,
      title: 'Championship Finals: Basketball',
      date: 'Aug 18, 2026',
      badge: 'Confirmed',
      badgeStyle: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    },
    {
      id: 2,
      title: 'Global AI & Tech Summit 2026',
      date: 'Aug 02, 2026',
      badge: 'Upcoming',
      badgeStyle: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-xs transition-opacity duration-200">
      <div className="w-full max-w-sm bg-[#181a27] border-l border-slate-800 h-full p-5 flex flex-col justify-between shadow-2xl transition-transform duration-300">
        <div>
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h2 className="text-sm font-bold text-white">My Bookings Quick View</h2>
            <button
              type="button"
              onClick={onClose}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors duration-200 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-4 space-y-3">
            {dummyBookings.map((item) => (
              <div
                key={item.id}
                className="p-3.5 rounded-xl bg-[#202334] border border-slate-700/70 hover:border-purple-500/40 transition-all duration-200 hover:-translate-y-0.5 flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-white truncate">{item.title}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">{item.date}</p>
                </div>

                <div className="flex flex-col items-end gap-1.5 shrink-0">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${item.badgeStyle}`}>
                    {item.badge}
                  </span>
                  <button
                    type="button"
                    className="px-2.5 py-1 rounded-md text-[10px] font-medium bg-slate-800 hover:bg-rose-500/20 text-slate-200 hover:text-rose-300 border border-slate-700 transition-colors duration-200 cursor-pointer"
                  >
                    Cancel Booking
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full py-2 rounded-xl bg-[#24273a] hover:bg-slate-700 text-xs font-semibold text-white transition-all duration-200 active:scale-95 cursor-pointer"
        >
          Close
        </button>
      </div>
    </div>
  );
}

export default MyBookingsDrawer;
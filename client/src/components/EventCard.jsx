import React from 'react';
import { MapPin, Calendar, AlertTriangle, Pencil, Trash2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

/**
 * Dummy Event Card Component
 * Visual UI with hover lift, image zoom, and action button micro-interactions.
 */
const  EventCard = ({ event, onBookClick, onEditClick, onDeleteClick }) => {

  const {user} = useAuth();
  return (
    <div className="group bg-[#191b28] rounded-xl overflow-hidden border border-slate-800/90 hover:border-purple-500/60 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-purple-950/40 flex flex-col justify-between">
      <div>
        {/* Image Container with Smooth Zoom */}
        <div className="relative h-40 overflow-hidden">
          <img
            src={event.image}
            alt={event.name}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#191b28] via-transparent to-transparent opacity-70" />
        </div>

        {/* Event Details */}
        <div className="p-4">
          <h3 className="text-base font-bold text-white line-clamp-1 group-hover:text-purple-200 transition-colors duration-200">
            {event.name}
          </h3>

          <div className="mt-2.5 flex items-center justify-between text-xs text-slate-400">
            <span className="flex items-center gap-1.5 truncate">
              <MapPin className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              {event.venue}
            </span>
            <span
              className={`font-bold text-sm ${
                event.price === 'Free' ? 'text-emerald-400' : 'text-orange-400'
              }`}
            >₹
              {event.price}
            </span>
          </div>

          <div className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-400">
            <Calendar className="w-3.5 h-3.5 text-slate-500 shrink-0" />
            <span>{event.date}</span>
          </div>

          {/* Seats Left Pill */}
          <div className="mt-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-500/10 border border-amber-500/25 text-amber-300 text-[11px] font-medium">
            <AlertTriangle className="w-3 h-3 text-amber-400" />
            <span>{event.seatsText}</span>
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="px-4 pb-4 pt-1 flex items-center gap-2">
        <button
          type="button"
          onClick={() => onBookClick(event)}
          className="flex-1 py-2 px-3 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-purple-600 via-fuchsia-500 to-orange-400 hover:opacity-95 shadow-md shadow-purple-600/20 transition-all duration-200 hover:brightness-110 active:scale-95 cursor-pointer"
        >
          Book Tickets
        </button>
        {user.role === "admin" ?<> <button
          type="button"
          onClick={() => onEditClick(event)}
          title="Edit Event"
          className="p-2 rounded-lg bg-[#232638] hover:bg-purple-500/20 text-slate-300 hover:text-purple-300 border border-slate-700/70 transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
        >
          <Pencil className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => onDeleteClick(event)}
          title="Delete Event"
          className="p-2 rounded-lg bg-[#232638] hover:bg-rose-500/20 text-slate-300 hover:text-rose-300 border border-slate-700/70 transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
        </>
         : ""}
        

        
      </div>
    </div>
  );
}
export default EventCard;
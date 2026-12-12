import React,{useState} from "react";
import { MapPin, Calendar, AlertTriangle, Pencil, Trash2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import UpdateEvent from "./UpdateEvent";

const DUMMY_IMAGES = {
  concert:
    "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=800&q=80",
  conference:
    "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80",

  sports:
    "https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&w=800&q=80",
  theatre:
    "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80",
};

const EventCard = ({ event, onBookClick, onEventDeleted, onEditEvent }) => {
  const { user } = useAuth();

  // for time formatting
  const formatDate = (dateString) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "long",
      day: "2-digit",
      year: "numeric",
      timeZone: "UTC", // Keeps the exact UTC date without shifting to the previous day
    });
  };

  // api for deleting events
  const deleteEvents = async (id) => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/events/${id}`,
        {
          method: "DELETE",
          credentials: "include",
        },
      );
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      if (data.success) {
        alert(data.message);
      }

      // Notify Homepage (parent) to update and re-render
      if (onEventDeleted) {
        onEventDeleted(id);
      }
    } catch (error) {
      console.error(error.message);
    }
  };

  return (
    <div className="group  bg-[#191b28] rounded-xl overflow-hidden border border-slate-800/90 hover:border-purple-500/60 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-purple-950/40 flex flex-col justify-between">
      <div className="relative">
        <p className="absolute text-sm z-10 right-3 bg-amber-500 text-center px-2 top-1 rounded-xl ">
          {event.category.toUpperCase()}
        </p>
        {/* Image Container with Smooth Zoom */}
        <div className="relative h-40 overflow-hidden">
          <img
            src={DUMMY_IMAGES[event.category]}
            alt={event.name}
            className="w-full relative h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
          />
          <p className="absolute text-amber-500 flex right-0 border-2 border-[#191b28] rounded-xl px-2 m-1 z-10">
            {event.category}
          </p>
          <div className="absolute inset-0 bg-gradient-to-t from-[#191b28] via-transparent to-transparent opacity-70" />
        </div>

        {/* Event Details */}
        <div className="p-4">
          <h3 className="text-base font-bold text-white line-clamp-1 group-hover:text-purple-200 transition-colors duration-200">
            {event.name.toUpperCase()}
            <span className="text-xs bg-gray-700 px-2 ml-2 rounded-2xl font-semibold text-gray-400">
              {event.eventCode}
            </span>
          </h3>

          <div className="mt-2.5 flex items-center justify-between text-xs text-slate-400">
            <span className="flex items-center gap-1.5 truncate">
              <MapPin className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              {event.venue}
            </span>
            <span
              className={`font-bold text-sm ${
                event.price === "Free" ? "text-emerald-400" : "text-orange-400"
              }`}
            >
              ₹{event.price}
            </span>
          </div>

          <div className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-400">
            <Calendar className="w-3.5 h-3.5 text-slate-500 shrink-0" />
            <span>{formatDate(event.date)}</span>
          </div>

          {/* Seats Left Pill */}
          <div
            className={`mt-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-500/10 border border-amber-500/25 ${event.seats - event.bookedSeats < 100 ? "text-amber-300" : "text-green-300"}  text-[11px] font-medium`}
          >
            {event.seats - event.bookedSeats < 100 ?
              <AlertTriangle className="w-3 h-3 text-amber-400" />
            : ""}
            <span>
              {event.seats - event.bookedSeats}/{event.seats}
            </span>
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
        {user.role === "admin" ?
          <>
            {" "}
            <button
              onClick={() => {
                onEditEvent(event);
              }}
              type="button"
              title="Edit Event"
              className="p-2 rounded-lg bg-[#232638] hover:bg-purple-500/20 text-slate-300 hover:text-purple-300 border border-slate-700/70 transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
            >
              <Pencil className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => {
                if (
                  window.confirm("Are you sure you want to delete this event?")
                ) {
                  deleteEvents(event._id);
                }
              }}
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
};
export default EventCard;

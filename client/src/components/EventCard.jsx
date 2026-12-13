import { useState } from "react";
import {
  MapPin,
  Calendar,
  AlertTriangle,
  Pencil,
  Trash2,
  Armchair,
  X,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { usePopup } from "../context/usePopup";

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

// Presents one event and exposes booking/admin actions appropriate to the user.
const EventCard = ({ event, eventHasStarted, onBookClick, onEventDeleted, onEditEvent }) => {
  const [seatDiv, setSeatDiv] = useState(false);
  const [extraSeats, setExtraSeats] = useState("");
  const { user } = useAuth();
  const { showAlert, showConfirm } = usePopup();

  const formatDate = (dateString) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "long",
      day: "2-digit",
      year: "numeric",
      timeZone: "UTC",
    });
  };

  const deleteEvents = async (id) => {
    // Delete is confirmed by the caller before this request reaches the API.
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/events/${id}`,
        {
          method: "DELETE",
          credentials: "include",
        }
      );
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
      }
      if (data.success) {
        await showAlert(data.message);
      }
      if (onEventDeleted) {
        onEventDeleted(id);
      }
    } catch (error) {
      console.error(error.message);
    }
  };

  const addSeats = async (id) => {
    // Ask the admin-only endpoint to increase capacity, then refresh the listing.
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/events/${id}/add-seats`,
        {
          method: "POST",
          credentials: "include",
          body : JSON.stringify({extraSeats : extraSeats}),
          headers : {
            "Content-Type" : "application/json"
          }
        }
      );
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
      }
      if (data.success) {
        await showAlert(data.message);
      }
      if (onEventDeleted) {
        onEventDeleted(id);
      }
    } catch (error) {
      console.error(error.message);
    }
  };


  return (
    // Establish a positioning context for the inline add-seats popup.
    <div className="relative group bg-[#191b28] rounded-xl overflow-hidden border border-slate-800/90 hover:border-purple-500/60 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-purple-950/40 flex flex-col justify-between">
      
      {/* Dim and disable the card underneath the add-seats popup. */}
      <div
        className={`flex flex-col justify-between h-full transition-all duration-200 ${
          seatDiv ? "blur-sm pointer-events-none select-none opacity-60" : ""
        }`}
      >
        <div className="relative">
          <p className="absolute text-xs font-semibold z-10 right-3 bg-amber-500 text-slate-950 text-center px-2.5 py-0.5 top-2.5 rounded-full">
            {event.category.toUpperCase()}
          </p>

          {/* Image Container */}
          <div className="relative h-40 overflow-hidden">
            <img
              src={DUMMY_IMAGES[event.category]}
              alt={event.name}
              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#191b28] via-transparent to-transparent opacity-70" />
          </div>

          {/* Event Details */}
          <div className="p-4">
            <h3 className="text-base font-bold text-white line-clamp-1 group-hover:text-purple-200 transition-colors duration-200">
              {event.name.toUpperCase()}
              <span className="text-xs bg-gray-700 px-2 ml-2 rounded-2xl font-semibold text-gray-300">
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
              <span>{formatDate(event.date)}, {event.time}</span>
            </div>

            {/* Seats Left Pill & Add Seats Button */}
            <div className="mt-3 flex items-center justify-between">
              <div
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-500/10 border border-amber-500/25 ${
                  event.seats - event.bookedSeats < 100
                    ? "text-amber-300"
                    : "text-green-300"
                } text-[11px] font-medium`}
              >
                {event.seats - event.bookedSeats < 100 && (
                  <AlertTriangle className="w-3 h-3 text-amber-400" />
                )}
                <span>
                  {event.seats - event.bookedSeats}/{event.seats}
                </span>
              </div>

              {user?.role === "admin" && (
                <button
                  type="button"
                  onClick={() => setSeatDiv(true)}
                  disabled={eventHasStarted}
                  title={eventHasStarted ? "Cannot add seats after the event starts" : "Add seats"}
                  className="flex items-center gap-1.5 rounded-lg bg-[#232638] hover:bg-purple-500/20 border border-slate-700 hover:border-purple-500/50 text-slate-200 text-xs font-medium px-2.5 py-1 transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-[#232638]"
                >
                  <Armchair size={14} className="text-purple-400" />
                  Add Seats
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Action Footer */}
        <div className="px-4 pb-4 pt-1 flex items-center gap-2">
          <button
            type="button"
            onClick={() => onBookClick(event)}
            disabled={eventHasStarted}
            className="flex-1 py-2 px-3 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-purple-600 via-fuchsia-500 to-orange-400 hover:opacity-95 shadow-md shadow-purple-600/20 transition-all duration-200 hover:brightness-110 active:scale-95 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:brightness-100"
          >
            {eventHasStarted ? "Event Started" : "Book Tickets"}
          </button>
          {user?.role === "admin" && (
            <>
              <button
                onClick={() => onEditEvent(event)}
                type="button"
                disabled={eventHasStarted}
                title={eventHasStarted ? "Cannot edit an event after it starts" : "Edit Event"}
                className="p-2 rounded-lg bg-[#232638] hover:bg-purple-500/20 text-slate-300 hover:text-purple-300 border border-slate-700/70 transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
              <button
              disabled={eventHasStarted}
                type="button"
                onClick={async () => {
                  const confirmed = await showConfirm(
                    "Are you sure you want to delete this event?",
                    { confirmText: "Delete" },
                  );
                  if (confirmed) {
                    await deleteEvents(event._id);
                  }
                }}
                title={eventHasStarted ? "Cannot delete an event after it starts" : "Delete Event"}
                className="p-2 rounded-lg bg-[#232638] hover:bg-rose-500/20 text-slate-300 hover:text-rose-300 border disabled:cursor-not-allowed  border-slate-700/70 transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </>
          )}
        </div>
      </div>

      {/* Inline seat editor shown only while the admin is adding capacity. */}
      {seatDiv && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-56 rounded-xl bg-[#1c1e2d] border border-purple-500/50 p-4 shadow-2xl shadow-black/80">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-white flex items-center gap-1.5">
              <Armchair size={14} className="text-purple-400" />
              Add More Seats
            </span>
            <button
              type="button"
              onClick={() => {
                setSeatDiv(false);
                setExtraSeats("");
              }}
              className="text-slate-400 hover:text-rose-400 transition-colors cursor-pointer"
            >
              <X size={16} />
            </button>
          </div>

          <input
            type="number"
            min="1"
            value={extraSeats}
            onChange={(e) => setExtraSeats(e.target.value)}
            placeholder="e.g. 50"
            className="w-full rounded-lg bg-[#12131c] border border-slate-700 px-3 py-1.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/30 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
          />

          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setSeatDiv(false);
                setExtraSeats("");
              }}
              className="flex-1 py-1.5 rounded-lg bg-[#25283b] hover:bg-slate-700 text-slate-300 text-xs font-medium transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                if (eventHasStarted) return;
                addSeats(event._id);
                setSeatDiv(false);
              }}
              disabled={eventHasStarted}
              className="flex-1 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold shadow-md shadow-purple-600/30 transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default EventCard;

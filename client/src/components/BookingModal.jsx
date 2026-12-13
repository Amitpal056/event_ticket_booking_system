import { useState } from "react";
import { X, Minus, Plus } from "lucide-react";
import { usePopup } from "../context/usePopup";

/**
 * Dummy Book Tickets Modal
 * Static/placeholder display with entrance & button animations.
 */
const BookingModal = ({ isOpen, event, onClose }) => {
  const { showAlert } = usePopup();
  const [seatNumbers, setSeatNumber] = useState(1);
  if (!isOpen) return null;

  const bookEvent = async (id) => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/events/${id}/book`,
        {
          method: "POST",
          credentials: "include",
          body: JSON.stringify({ tickets : seatNumbers }),
          headers: {
            "Content-Type": "application/json",
          },
        },
      );
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
      }
      if (data.success) {
        await showAlert(data.message);
      }
      if (onClose) {
        onClose();
      }
    } catch (error) {
      console.error(error.message);
    }
  };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 transition-opacity duration-200">
      <div className="w-full max-w-sm bg-[#1b1d2b] border border-slate-700/80 rounded-2xl p-5 shadow-2xl transition-all duration-300 scale-100">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-base font-bold text-white">
            Book Tickets for Event
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors duration-200 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="mt-1 text-xs text-slate-400 truncate">
          {event ? event.name : "Selected Event"}
        </p>

        <div className="mt-4 flex items-center justify-between bg-[#141622] p-3 rounded-xl border border-slate-800">
          <div>
            <p className="text-xs font-medium text-slate-200">Select tickets</p>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Seats available: {event.seats - event.bookedSeats}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                if (seatNumbers > 1) {
                  setSeatNumber((prev) => prev - 1);
                }
              }}
              type="button"
              className="w-7 h-7 rounded-md bg-[#24273a] hover:bg-slate-700 flex items-center justify-center text-white transition-transform duration-150 active:scale-90 cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="text-sm font-bold text-white w-4 text-center">
              {seatNumbers}
            </span>
            <button
              onClick={() => {
                if (seatNumbers <= event.seats - event.bookedSeats) {
                  setSeatNumber((prev) => prev + 1);
                }
              }}
              type="button"
              className="w-7 h-7 rounded-md bg-[#24273a] hover:bg-slate-700 flex items-center justify-center text-white transition-transform duration-150 active:scale-90 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
          <p className=" text-sm m-2 text-gray-300">Total price : {event.price * seatNumbers}</p>

        <button
          type="button"
          onClick={() => {
            bookEvent(event._id);
          }}
          className="mt-4 w-full py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-purple-600 via-fuchsia-500 to-orange-400 hover:opacity-95 shadow-lg shadow-purple-600/25 transition-all duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer"
        >
          Confirm Booking
        </button>
      </div>
    </div>
  );
};

export default BookingModal;

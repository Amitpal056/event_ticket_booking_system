import {useEffect, useState} from "react";
import { X } from "lucide-react";
import { usePopup } from "../context/usePopup";

// Loads the current user's bookings and supports cancellation before event start.
const MyBookingsDrawer = ({ isOpen, onClose }) => {
  const { showAlert, showConfirm } = usePopup();
  const [bookings,setBookings] = useState();
  const [reRender, setReRender] = useState(false);

  // Format the date portion consistently with the calendar date stored for the event.
   const formatDate = (dateString) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "long",
      day: "2-digit",
      year: "numeric",
      timeZone: "UTC",
    });
  };

  // Used with each event's separate time field to decide whether cancellation is allowed.
  let today = new Date();
  

  const fetchBooking = async () => {
    // Load only the current user's bookings through the authenticated endpoint.
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/bookings/me`,
        {
          method: "GET",
          credentials: "include"
        },
      );
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
      }
      if (data.success) {
        setBookings(data.booking);
      }
    } catch (error) {
      console.error(error.message);
    }
  };

  const cancelBooking = async (id) => {
    // The server verifies ownership and event timing before cancelling.
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/bookings/${id}/cancel`,
        {
          method: "POST",
          credentials: "include",
          body : JSON.stringify({id : id}),
          headers : {
            "Content-Type" : "application/json"
          }
        },
      );
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
      }
      setReRender(true);
    } catch (error) {
      console.error(error.message);
    }
  };

  useEffect(() => {
    if (isOpen) fetchBooking();
  }, [reRender, isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-xs transition-opacity duration-200">
      <div className="w-full max-w-sm bg-[#181a27] border-l border-slate-800 h-full p-5 flex flex-col shadow-2xl transition-transform duration-300">
        <div className="flex min-h-0 flex-1 flex-col">
          <div className="flex shrink-0 items-center justify-between pb-3 border-b border-slate-800">
            <h2 className="text-sm font-bold text-white">
              My Bookings Quick View
            </h2>
            <button
              type="button"
              onClick={onClose}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors duration-200 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-4 min-h-0 flex-1 space-y-3 overflow-y-auto pr-1 no-scrollbar">
            {bookings ? bookings.map((item) => (
              
              <div
                key={item._id}
                className="p-3.5 rounded-xl bg-[#202334] border border-slate-700/70 hover:border-purple-500/40 transition-all duration-200 hover:-translate-y-0.5 flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-white truncate">
                    {item.event.name.toUpperCase()}
                  </p>
                  <div className="flex">
                    <p className="text-[11px] text-slate-400 mt-0.5 mr-1">
                    {formatDate(item.event.date)}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    {item.event.time}
                  </p>
                  </div>
                  <div className="flex">
                    <p className="text-[11px] text-slate-400 mt-0.5 mr-1 bg-gray-700 rounded-md px-0.5">
                    Code : {item.event.eventCode}
                  </p>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                  
                    Tickets : {item.quantity}
                  </p>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-1.5 shrink-0">
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${item.status === "confirmed" ? 'bg-emerald-500/15 text-emerald-400' : "bg-red-900"}  border-emerald-500/30`}
                  >
                    {item.status.toUpperCase()}
                  </span>
                  {item.status === "confirmed" ? <button
                  onClick={async ()=>{
                    // Join the event's calendar date and time before checking its start.
                    const eventDate = new Date(item.event.date);
                    const dateStr = eventDate.toISOString().split("T")[0];  
                    const eventDateTime =  new Date(`${dateStr}T${item.event.time}:00`)
                    // Reject cancellation once the event has begun.
                    if(eventDateTime <= today){
                      await showAlert("Event has started/passed");
                      return;
                    }
                    const confirmed = await showConfirm(
                      "Do you really want to cancel this booking?",
                      { confirmText: "Cancel booking" },
                    );
                    if(confirmed){
                      await cancelBooking(item._id);
                    }
                  }}
                    type="button"
                    className="px-2.5 py-1 active:scale-95 active:opacity-75 rounded-md text-[10px] font-medium bg-slate-800 hover:bg-rose-500/20 text-slate-200 hover:text-rose-300 border border-slate-700 transition-colors duration-200 cursor-pointer"
                  >
                    Cancel Booking
                  </button> : ""}
                </div>
              </div>
            )) : <p className="text-gray-500">No Bookings</p> }
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-4 w-full shrink-0 py-2 rounded-xl bg-[#24273a] hover:bg-slate-700 text-xs font-semibold text-white transition-all duration-200 active:scale-95 cursor-pointer"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default MyBookingsDrawer;

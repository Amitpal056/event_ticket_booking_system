import { useState } from "react";
import { X, ChevronDown } from "lucide-react";
import { usePopup } from "../context/usePopup";
import { API_URL } from "../config/api";

const today = new Date().toISOString().split("T")[0];

// Sends only fields entered by the admin and prevents reducing capacity below bookings.
const UpdateEvent = ({ event, isOpen, onClose, eventHasStarted = false }) => {
  const { showAlert } = usePopup();
  const [error, setError] = useState(false);
  const [seatError, setSeatError] = useState("");
  if (!isOpen) return null;

  const bookedSeats = Number(event?.bookedSeats) || 0;

  const addEvents = async (events) => {
    try {
      const response = await fetch(
        `${API_URL}/events/${event._id}`,
        {
          method: "PUT",
          credentials: "include",
          body: JSON.stringify(events),
          headers: {
            "Content-Type": "application/json",
          },
        },
      );
      const data = await response.json();
      if (!response.ok) {
        setError(true);
        throw new Error(data.message || "Something went wrong");
      }

      if (data.success) {
        await showAlert(data.message);
        onClose();
      }
    } catch (error) {
      console.error(error.message);
    }
  };

  const updateHandler = async (e) => {
    e.preventDefault();
    // Reject edits after the start time and preserve seats already assigned to bookings.
    if (eventHasStarted) {
      await showAlert("This event has already started and can no longer be edited.");
      return;
    }

    const seatValue = e.currentTarget.elements.eventSeats.value;
    if (seatValue !== "" && Number(seatValue) < bookedSeats) {
      setSeatError(`Total seats cannot be less than ${bookedSeats} tickets already booked.`);
      return;
    }
    setSeatError("");

    const event = {
      eventName: e.target.eventName.value,
      eventVenue: e.target.eventVenue.value,
      eventDate: e.target.eventDate.value,
      eventTime: e.target.eventTime.value,
      eventCode: e.target.eventCode.value.toUpperCase(),
      eventCategory: e.target.category.value,
      eventSeats: e.target.eventSeats.value,
      eventPrice: e.target.eventPrice.value,
    };
    await addEvents(event);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-xs p-4">
      <div className="w-full max-w-md bg-[#1b1d2b] border border-slate-700/80 rounded-2xl p-6 shadow-2xl transition-all duration-300">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <h3 className="text-base font-bold text-white">Update Event</h3>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={updateHandler}>
          {eventHasStarted && (
            <p className="mt-4 rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-200">
              This event has started. Editing is no longer available.
            </p>
          )}
          <fieldset disabled={eventHasStarted} className="mt-4 space-y-3 text-xs disabled:opacity-50">
            <input
              type="text"
              placeholder={event.name}
              name="eventName"
              className="w-full bg-[#24273a] text-white px-3 py-2.5 rounded-lg border border-slate-700 focus:outline-none focus:border-purple-500"
            />
            <input
              type="text"
              placeholder={event.venue}
              name="eventVenue"
              className="w-full bg-[#24273a] text-white px-3 py-2.5 rounded-lg border border-slate-700 focus:outline-none focus:border-purple-500"
            />
            <div className="grid grid-cols-2 gap-3">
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
                  name="eventDate"
                  min={today}
                  className="w-full rounded-lg border border-slate-700/60 bg-[#222536] py-2.5 pr-2 pl-9 text-xs text-white placeholder-slate-400 transition-colors duration-200 focus:border-purple-500 focus:outline-none [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-0"
                />
              </div>
              <input
                type="time"
                placeholder="Time"
                name="eventTime"
                className="w-full rounded-lg border border-slate-700 bg-[#24273a] px-3 py-2.5 text-white focus:border-purple-500 focus:outline-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col">
                <input
                  type="text"
                  placeholder={event.eventCode}
                  name="eventCode"
                  className="w-full h-full bg-[#24273a] text-white px-3 py-2.5 rounded-lg border border-slate-700 focus:outline-none focus:border-purple-500"
                />
                {error ?
                  <p className="text-xs text-red-400">
                    Event code already exists
                  </p>
                : ""}
              </div>
              <div className="lg:col-span-2">
                <label className="block text-[11px] font-medium text-slate-400 mb-1 ml-1">
                  Category
                </label>
                <div className="relative">
                  <select
                    name="category"
                    defaultValue={event.category}
                    className="w-full appearance-none bg-[#222536] text-xs text-white px-3 py-2.5 rounded-lg border border-slate-700/60 focus:outline-none focus:border-purple-500 transition-colors duration-200"
                  >
                    <option value="concert">Concert</option>
                    <option value="conference">Conference</option>
                    <option value="sports">Sports</option>
                    <option value="theatre">Theatre</option>
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <input
                  name="eventSeats"
                  type="number"
                  min={bookedSeats}
                  placeholder={event.seats}
                  aria-invalid={Boolean(seatError)}
                  aria-describedby={seatError ? "event-seats-error" : undefined}
                  onChange={() => setSeatError("")}
                  onInvalid={(e) => {
                    e.preventDefault();
                    setSeatError(`Total seats cannot be less than ${bookedSeats} tickets already booked.`);
                  }}
                  className="w-full bg-[#24273a] text-white px-3 py-2.5 rounded-lg border border-slate-700 focus:outline-none focus:border-purple-500"
                />
                {seatError && (
                  <p id="event-seats-error" className="mt-1 text-xs text-red-400">
                    {seatError}
                  </p>
                )}
              </div>
              <input
                type="number"
                name="eventPrice"
                placeholder={event.price}
                className="w-full bg-[#24273a] text-white px-3 py-2.5 rounded-lg border border-slate-700 focus:outline-none focus:border-purple-500"
              />
            </div>
          </fieldset>

          <div className="mt-5 flex justify-end gap-2 text-xs">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={eventHasStarted}
              className=" px-4 py-2 rounded-lg font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:opacity-95 transition-all active:scale-95 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
            >
              Update
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateEvent;

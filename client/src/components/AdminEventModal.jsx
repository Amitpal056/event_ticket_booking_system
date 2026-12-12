import React,{useState} from "react";
import { X, ChevronDown } from "lucide-react";


const today = new Date().toISOString().split("T")[0];

const AdminEventModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;
  const[error,setError] = useState(false);

  const addEvents = async (events) => {
    try{
      const response = await fetch(`${import.meta.env.VITE_API_URL}/events`,{
        method : "POST",
        credentials : "include",
        body : JSON.stringify(events),
        headers : {
          "Content-Type" : "application/json"
        }
      })
      const data =await response.json();
      if(!response.ok){
        setError(true);
        throw new Error(data.message || "Something went wrong");
      }

      if(data.success){
        alert(data.message);
        onClose();
      }
    }catch(error){
      console.error(error.message);
    }
  }

  const eventAddhandler =async (e) => {
    e.preventDefault();
    const event = {
      eventName : e.target.eventName.value,
      eventVenue : e.target.eventVenue.value,
      eventDate : e.target.eventDate.value,
      eventTime : e.target.eventTime.value,
      eventCode : e.target.eventCode.value.toUpperCase(),
      eventCategory : e.target.category.value,
      eventSeats : e.target.eventSeats.value,
      eventPrice : e.target.eventPrice.value
    }
    await addEvents(event);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-xs p-4">
      <div className="w-full max-w-md bg-[#1b1d2b] border border-slate-700/80 rounded-2xl p-6 shadow-2xl transition-all duration-300">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <h3 className="text-base font-bold text-white">Event Form</h3>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={eventAddhandler} >
          <div className="mt-4 space-y-3 text-xs">
            <input
            required
              type="text"
              placeholder="Event Name"
              name="eventName"
              className="w-full bg-[#24273a] text-white px-3 py-2.5 rounded-lg border border-slate-700 focus:outline-none focus:border-purple-500"
            />
            <input
            required
              type="text"
              placeholder="Venue / Location"
              name="eventVenue"
              className="w-full bg-[#24273a] text-white px-3 py-2.5 rounded-lg border border-slate-700 focus:outline-none focus:border-purple-500"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
              required
                type="date"
                min={today}
                placeholder="Date"
                name="eventDate"
                className="w-full bg-[#24273a] text-white px-3 py-2.5 rounded-lg border border-slate-700 focus:outline-none focus:border-purple-500"
              />
              <input
              required
                type="time"
                placeholder="Time"
                name="eventTime"
                className="w-full bg-[#24273a] text-white px-3 py-2.5 rounded-lg border border-slate-700 focus:outline-none focus:border-purple-500"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col">
                <input
              required
                type="text"
                placeholder="Event Code"
                name="eventCode"
                className="w-full h-full bg-[#24273a] text-white px-3 py-2.5 rounded-lg border border-slate-700 focus:outline-none focus:border-purple-500"
              />
              {error ? <p className="text-xs text-red-400">Event code already exists</p> : ""}
              </div>
              <div className="lg:col-span-2">
                <label className="block text-[11px] font-medium text-slate-400 mb-1 ml-1">
                  Category
                </label>
                <div className="relative">
                  <select
                    name="category"
                    defaultValue="Concert"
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
              <input
              required
                name="eventSeats"
                type="number"
                placeholder="Total seats"
                className="w-full bg-[#24273a] text-white px-3 py-2.5 rounded-lg border border-slate-700 focus:outline-none focus:border-purple-500"
              />
              <input
              required
                type="number"
                name="eventPrice"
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
              type="submit"
              className=" px-4 py-2 rounded-lg font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:opacity-95 transition-all active:scale-95 cursor-pointer"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminEventModal;

import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import HeroSearch from '../components/HeroSearch';
import EventCard from '../components/EventCard';
import BookingModal from '../components/BookingModal';
import MyBookingsDrawer from '../components/MyBookingsDrawer';
import AdminEventModal from '../components/AdminEventModal';
import UpdateEvent from '../components/UpdateEvent';
import { API_URL } from '../config/api';

const DUMMY_CATEGORIES = ['All', 'Concert', 'Conference', 'Sports', 'Theatre'];

// Combine the calendar day and separate time field to compare a local event start.
const getEventStartTime = (event) => {
  if (!event?.date) return Number.POSITIVE_INFINITY;
  const date = new Date(event.date).toISOString().slice(0, 10);
  return new Date(`${date}T${event.time || '00:00'}:00`).getTime();
};

export default function Homepage() {
  // Owns the event list and the state that opens the page's booking/admin panels.
  const [deletedEvent, setDeletedEvent] = useState();
  const [selectedCat, setSelectedCat] = useState('all');
  const [events, setEvents] = useState([]);
  const [now, setNow] = useState(Date.now());
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingsDrawerOpen, setBookingsDrawerOpen] = useState(false);
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [editEvent, setEditEvent] = useState();
  const [updateEvent, setUpdateEvent] = useState(false);

  const fetchEvents = async () => {
    // Load the full event collection; filtering and past-event ordering happen below.
    try {
      const response = await fetch(`${API_URL}/events`, {
        method: 'GET',
        credentials: 'include',
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong');
      }
      setEvents(data.events);
    } catch (error) {
      console.error(error.message);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, [adminModalOpen, deletedEvent ,updateEvent, bookingModalOpen,bookingsDrawerOpen]);

  useEffect(() => {
    const clock = window.setInterval(() => setNow(Date.now()), 30_000);
    return () => window.clearInterval(clock);
  }, []);

  const sortedEvents = [...events].sort((first, second) => {
    const firstStart = getEventStartTime(first);
    const secondStart = getEventStartTime(second);
    const firstIsPast = firstStart <= now;
    const secondIsPast = secondStart <= now;

    if (firstIsPast !== secondIsPast) return Number(firstIsPast) - Number(secondIsPast);
    return firstStart - secondStart;
  });

  // Sort upcoming events first, then keep started events at the end in date/time order.
  const filteredEvents = sortedEvents.filter(
    (event) => selectedCat === 'all' || event.category?.toLowerCase() === selectedCat
  );

  return (
    <div className="min-h-screen bg-[#12131c] text-slate-100 font-sans pb-16">
      <Navbar
        onOpenBookings={() => setBookingsDrawerOpen(true)}
        onOpenCreateModal={() => setAdminModalOpen(true)}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <HeroSearch
          onSearchResults={setEvents}
          onClearFilters={() => setSelectedCat("all")}
        />

        {/* Reserve space for results so the page layout remains steady while browsing. */}
        <section className="mt-10 min-h-[600px]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-white">All Events</h2>

              {/* Category Pills */}
              <div className="mt-3 flex items-center gap-2 flex-wrap">
                {DUMMY_CATEGORIES.map((cat) => {
                  const isActive = selectedCat === cat.toLowerCase();
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCat(cat.toLowerCase())}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer ${
                        isActive
                          ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
                          : 'bg-[#1c1e2d] text-slate-300 hover:bg-[#25283b] border border-slate-800'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Responsive grid for the filtered and time-sorted event cards. */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredEvents.length > 0 ? (
              filteredEvents.map((event) => (
                <EventCard
                  key={event._id}
                  event={event}
                  eventHasStarted={getEventStartTime(event) <= now}
                  
                  onBookClick={(ev) => {
                    setSelectedEvent(ev);
                    setBookingModalOpen(true);
                  }}
                  onEventDeleted={(deletedId) => setDeletedEvent(deletedId)}
                  onEditEvent={(ev)=>{
                    setEditEvent(ev);
                    setUpdateEvent(true);
                  }}
                />
              ))
            ) : (
              <p className="text-slate-400 col-span-full py-10 text-center">
                No events found in this category.
              </p>
            )}
          </div>
        </section>
      </main>

      <BookingModal
        isOpen={bookingModalOpen}
        event={selectedEvent}
        onClose={() => setBookingModalOpen(false)}
      />

      <MyBookingsDrawer
        isOpen={bookingsDrawerOpen}
        onClose={() => setBookingsDrawerOpen(false)}
      />

      <AdminEventModal
        isOpen={adminModalOpen}
        onClose={() => setAdminModalOpen(false)}
      />

      <UpdateEvent
      isOpen={updateEvent}
      event={editEvent}
      eventHasStarted={getEventStartTime(editEvent) <= now}
      onClose={() => setUpdateEvent(false)}
      />
    </div>
  );
}

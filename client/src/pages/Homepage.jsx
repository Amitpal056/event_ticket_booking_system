import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import HeroSearch from '../components/HeroSearch';
import EventCard from '../components/EventCard';
import BookingModal from '../components/BookingModal';
import MyBookingsDrawer from '../components/MyBookingsDrawer';
import AdminEventModal from '../components/AdminEventModal';
import { useEffect } from 'react';

// Static Dummy Event Data for UI Layout
const DUMMY_EVENTS = [
  {
    id: 1,
    name: 'Neon Horizon Music Festival',
    venue: 'Arena X, NY',
    price: '75',
    date: 'July 14, 2026',
    seatsText: '48/500 seats left',
    image:
      'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2,
    name: 'Global AI & Tech Summit 2026',
    venue: 'Convention Center',
    price: '120',
    date: 'Aug 02, 2026',
    seatsText: '120/300 seats left',
    image:
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3,
    name: 'Championship Finals: Basketball',
    venue: 'Metro Stadium',
    price: '45',
    date: 'Aug 18, 2026',
    seatsText: '85/400 seats left',
    image:
      'https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 4,
    name: 'Indie Film & Art Gala',
    venue: 'Grand Theater',
    price: 'Free',
    date: 'Sep 05, 2026',
    seatsText: '30/150 seats left',
    image:
      'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80',
  },
];

const DUMMY_CATEGORIES = ['All', 'Concert', 'Conference', 'Sports', 'Theatre'];

/**
 
    const formatDate = (dateString) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "long",
      day: "2-digit",
      year: "numeric",
      timeZone: "UTC", // Keeps the exact UTC date without shifting to the previous day
    });
  };
 */
export default function Homepage() {

  const [events, setEvents] = useState();
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingsDrawerOpen, setBookingsDrawerOpen] = useState(false);
  const [adminModalOpen, setAdminModalOpen] = useState(false);

  const fetchEvents = async () => {
    try{
      const response = await fetch(`${import.meta.env.VITE_API_URL}/events`,{
        method : "GET",
        credentials : "include"
      })
      const data = await response.json();
      if(!response.ok){
        throw new Error(data.message || "Something went wrong");
      }
      setEvents(data.events);

    }catch(error){
      console.error(error.message);
    }
  }

  useEffect(()=> {
    fetchEvents();
  },[])
  

  return (
    <div className="min-h-screen bg-[#12131c] text-slate-100 font-sans pb-16">
      {/* Top Navbar with Logout Button */}
      <Navbar
        onOpenBookings={() => setBookingsDrawerOpen(true)}
        onOpenCreateModal={() => setAdminModalOpen(true)}
      />

      {/* Main Page Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {/* Hero Banner & Dummy Search Inputs */}
        <HeroSearch />

        {/* Upcoming Events Section */}
        <section className="mt-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-white">Upcoming Events</h2>

              {/* Static Category Pills */}
              <div className="mt-3 flex items-center gap-2 flex-wrap">
                {DUMMY_CATEGORIES.map((cat, idx) => (
                  <button
                    key={cat}
                    type="button"
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer ${
                      idx === 0
                        ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
                        : 'bg-[#1c1e2d] text-slate-300 hover:bg-[#25283b] border border-slate-800'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* 4-Card Grid */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DUMMY_EVENTS.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                onBookClick={(ev) => {
                  setSelectedEvent(ev);
                  setBookingModalOpen(true);
                }}
                onEditClick={() => setAdminModalOpen(true)}
                onDeleteClick={() => {}}
              />
            ))}
          </div>
        </section>
      </main>

      {/* Dummy Modals & Drawer */}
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
    </div>
  );
}
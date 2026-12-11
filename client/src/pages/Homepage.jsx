import { useMemo, useState } from "react";
import {
  Bell,
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Heart,
  MapPin,
  Menu,
  Minus,
  Plus,
  Search,
  Sparkles,
  Ticket,
  UserRound,
  Users,
  X,
} from "lucide-react";

const events = [
  {
    id: 1,
    title: "Neon Horizon Music Festival",
    category: "Music",
    date: "July 14, 2026",
    time: "7:30 PM",
    location: "Skyline Arena",
    price: 75,
    seats: 48,
    image:
      "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 2,
    title: "Global AI & Tech Summit 2026",
    category: "Tech",
    date: "Aug 02, 2026",
    time: "9:00 AM",
    location: "Convention Center",
    price: 120,
    seats: 120,
    image:
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 3,
    title: "Championship Finals: Basketball",
    category: "Sports",
    date: "Aug 18, 2026",
    time: "6:00 PM",
    location: "Metro Dome",
    price: 45,
    seats: 85,
    image:
      "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 4,
    title: "Indie Film & Art Gala",
    category: "Arts",
    date: "Sep 05, 2026",
    time: "6:30 PM",
    location: "The Grand Theatre",
    price: 0,
    seats: 150,
    image:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=900&q=85",
  },
];

const categories = ["All", "Music", "Tech", "Sports", "Arts"];

const Logo = () => (
  <a href="#" className="flex items-center gap-2.5" aria-label="EventVibe home">
    <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 shadow-lg shadow-violet-500/25">
      <Ticket size={19} strokeWidth={2.5} />
    </span>
    <span className="text-lg font-bold tracking-tight text-white">EventVibe</span>
  </a>
);

const SelectField = ({ icon: Icon, label, children }) => (
  <label className="relative flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.055] px-3.5 py-3 text-slate-300 transition focus-within:border-violet-400/70 focus-within:bg-white/[0.08]">
    <Icon size={17} className="shrink-0 text-slate-400" />
    <span className="sr-only">{label}</span>
    <select className="w-full cursor-pointer appearance-none bg-transparent pr-5 text-sm text-slate-100 outline-none">
      {children}
    </select>
    <ChevronDown
      size={15}
      className="pointer-events-none absolute right-3 text-slate-400"
    />
  </label>
);

const EventCard = ({ event, onBook, onFavorite, isFavorite }) => (
  <article className="group overflow-hidden rounded-2xl border border-white/10 bg-[#1a2442]/85 shadow-xl shadow-slate-950/10 transition duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:shadow-violet-950/30">
    <div className="relative h-44 overflow-hidden">
      <img
        src={event.image}
        alt=""
        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#11182e] via-transparent to-transparent" />
      <span className="absolute left-3 top-3 rounded-full border border-white/10 bg-slate-950/65 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
        {event.category}
      </span>
      <button
        type="button"
        onClick={() => onFavorite(event.id)}
        className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-slate-950/65 text-white backdrop-blur-md transition hover:bg-slate-900"
        aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
      >
        <Heart
          size={17}
          fill={isFavorite ? "currentColor" : "none"}
          className={isFavorite ? "text-rose-400" : ""}
        />
      </button>
      <span className="absolute bottom-3 right-3 rounded-lg bg-slate-950/70 px-2.5 py-1 text-sm font-bold text-white backdrop-blur-md">
        {event.price === 0 ? "Free" : `$${event.price}`}
      </span>
    </div>

    <div className="p-4">
      <h3 className="min-h-12 text-base font-bold leading-6 text-white">
        {event.title}
      </h3>
      <div className="mt-3 space-y-2 text-sm text-slate-400">
        <p className="flex items-center gap-2">
          <MapPin size={15} className="text-violet-400" />
          {event.location}
        </p>
        <p className="flex items-center gap-2">
          <CalendarDays size={15} className="text-violet-400" />
          {event.date}
          <span className="text-slate-600">•</span>
          <Clock3 size={15} className="text-violet-400" />
          {event.time}
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-white/[0.07] pt-4">
        <span className="flex items-center gap-1.5 text-xs font-medium text-amber-300">
          <Users size={14} />
          {event.seats} seats left
        </span>
        <button
          type="button"
          onClick={() => onBook(event)}
          className="rounded-lg bg-gradient-to-r from-violet-500 to-fuchsia-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-violet-500/15 transition hover:brightness-110"
        >
          Book tickets
        </button>
      </div>
    </div>
  </article>
);

const BookingModal = ({ event, onClose }) => {
  const [quantity, setQuantity] = useState(1);
  const [confirmed, setConfirmed] = useState(false);

  if (!event) return null;

  const total = event.price * quantity;

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-slate-950/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-title"
    >
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#17203a] p-6 shadow-2xl shadow-black/40">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-violet-400">
              Secure checkout
            </p>
            <h2 id="booking-title" className="text-xl font-bold text-white">
              {confirmed ? "You’re all set!" : "Book your tickets"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid h-9 w-9 place-items-center rounded-full bg-white/[0.06] text-slate-300 hover:bg-white/10"
            aria-label="Close booking dialog"
          >
            <X size={18} />
          </button>
        </div>

        {confirmed ? (
          <div className="py-8 text-center">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-400/15 text-emerald-300">
              <Ticket size={30} />
            </div>
            <p className="mt-5 font-semibold text-white">{event.title}</p>
            <p className="mt-2 text-sm text-slate-400">
              {quantity} {quantity === 1 ? "ticket" : "tickets"} reserved for{" "}
              {event.date}.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 w-full rounded-xl bg-gradient-to-r from-violet-500 to-fuchsia-500 px-4 py-3 font-semibold text-white"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <div className="mt-6 rounded-2xl border border-white/[0.08] bg-white/[0.04] p-4">
              <p className="font-semibold text-white">{event.title}</p>
              <p className="mt-1 text-sm text-slate-400">
                {event.date} · {event.time}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-white">Number of tickets</p>
                <p className="mt-1 text-xs text-slate-400">Maximum 8 per booking</p>
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-white/10 p-1">
                <button
                  type="button"
                  onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                  className="grid h-8 w-8 place-items-center rounded-lg bg-white/[0.06] text-white disabled:opacity-40"
                  disabled={quantity === 1}
                  aria-label="Decrease ticket count"
                >
                  <Minus size={16} />
                </button>
                <span className="w-5 text-center font-semibold text-white">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((value) => Math.min(8, value + 1))}
                  className="grid h-8 w-8 place-items-center rounded-lg bg-white/[0.06] text-white disabled:opacity-40"
                  disabled={quantity === 8}
                  aria-label="Increase ticket count"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-white/[0.08] pt-5">
              <span className="text-sm text-slate-400">Total</span>
              <span className="text-2xl font-bold text-white">
                {total === 0 ? "Free" : `$${total}`}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setConfirmed(true)}
              className="mt-5 w-full rounded-xl bg-gradient-to-r from-violet-500 to-fuchsia-500 px-4 py-3 font-semibold text-white shadow-lg shadow-violet-500/20 transition hover:brightness-110"
            >
              Confirm booking
            </button>
          </>
        )}
      </div>
    </div>
  );
};

const Homepage = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [favoriteIds, setFavoriteIds] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const filteredEvents = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return events.filter((event) => {
      const matchesCategory =
        selectedCategory === "All" || event.category === selectedCategory;
      const matchesSearch =
        !normalizedQuery ||
        `${event.title} ${event.location} ${event.category}`
          .toLowerCase()
          .includes(normalizedQuery);

      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  const toggleFavorite = (eventId) => {
    setFavoriteIds((currentIds) =>
      currentIds.includes(eventId)
        ? currentIds.filter((id) => id !== eventId)
        : [...currentIds, eventId],
    );
  };

  return (
    <div className="min-h-screen bg-[#0b1020] text-slate-200">
      <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#0b1020]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Logo />

          <div className="hidden w-full max-w-sm items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.045] px-3.5 py-2.5 md:flex">
            <Search size={17} className="text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search events, venues..."
              className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
            />
          </div>

          <div className="hidden items-center gap-2 md:flex">
            <button
              type="button"
              className="relative grid h-10 w-10 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-slate-300 transition hover:bg-white/[0.08]"
              aria-label="Notifications"
            >
              <Bell size={18} />
              <span className="absolute right-2 top-1.5 h-2 w-2 rounded-full bg-fuchsia-500 ring-2 ring-[#0b1020]" />
            </button>
            <button
              type="button"
              className="flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.04] px-3 py-2 text-left transition hover:bg-white/[0.08]"
            >
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white">
                <UserRound size={17} />
              </span>
              <span className="hidden lg:block">
                <span className="block text-xs font-semibold text-white">Alex Carter</span>
                <span className="block text-[11px] text-slate-500">My account</span>
              </span>
              <ChevronDown size={14} className="text-slate-500" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}
            className="grid h-10 w-10 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.04] md:hidden"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-white/[0.07] px-4 py-4 md:hidden">
            <div className="flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.045] px-3 py-2.5">
              <Search size={17} className="text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search events..."
                className="w-full bg-transparent text-sm text-white outline-none"
              />
            </div>
            <nav className="mt-4 grid grid-cols-2 gap-2 text-sm">
              {["Explore", "My bookings", "Favorites", "Account"].map((item) => (
                <a
                  key={item}
                  href="#events"
                  className="rounded-lg px-3 py-2 text-slate-300 hover:bg-white/[0.06]"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
            </nav>
          </div>
        )}
      </header>

      <main>
        <section className="relative overflow-hidden border-b border-white/[0.06]">
          <div className="absolute inset-0 hero-grid opacity-30" />
          <div className="absolute -left-32 top-10 h-72 w-72 rounded-full bg-violet-600/20 blur-3xl" />
          <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-fuchsia-600/15 blur-3xl" />

          <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mx-auto mb-5 flex w-fit items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/10 px-3 py-1.5 text-xs font-semibold text-violet-300">
                <Sparkles size={14} />
                Your next unforgettable moment starts here
              </div>
              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Discover. Book.{" "}
                <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                  Experience.
                </span>
              </h1>
              <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
                Find the events you’ll love, reserve your place, and make every
                moment count.
              </p>
            </div>

            <div className="mx-auto mt-10 max-w-5xl rounded-2xl border border-white/[0.09] bg-[#131c35]/90 p-3 shadow-2xl shadow-slate-950/30 backdrop-blur-xl">
              <div className="flex flex-col gap-2 lg:flex-row">
                <label className="flex min-w-0 flex-[1.35] items-center gap-2 rounded-xl border border-white/10 bg-white/[0.055] px-3.5 py-3 transition focus-within:border-violet-400/70">
                  <Search size={17} className="shrink-0 text-slate-400" />
                  <span className="sr-only">Event name or artist</span>
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Event name or artist"
                    className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
                  />
                </label>
                <SelectField icon={MapPin} label="Location">
                  <option>All locations</option>
                  <option>New York</option>
                  <option>Los Angeles</option>
                  <option>Chicago</option>
                </SelectField>
                <SelectField icon={Ticket} label="Category">
                  <option>All categories</option>
                  <option>Music</option>
                  <option>Technology</option>
                  <option>Sports</option>
                  <option>Arts</option>
                </SelectField>
                <SelectField icon={CalendarDays} label="Date">
                  <option>Any date</option>
                  <option>This week</option>
                  <option>This month</option>
                  <option>Next 3 months</option>
                </SelectField>
                <button
                  type="button"
                  onClick={() =>
                    document
                      .getElementById("events")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="rounded-xl bg-gradient-to-r from-violet-500 to-fuchsia-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition hover:brightness-110"
                >
                  Search events
                </button>
              </div>
            </div>
          </div>
        </section>

        <section id="events" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-violet-400">
                Curated for you
              </p>
              <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                Upcoming events
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                className="grid h-10 w-10 place-items-center rounded-xl border border-white/[0.08] text-slate-400 transition hover:bg-white/[0.06] hover:text-white"
                aria-label="Previous events"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                className="grid h-10 w-10 place-items-center rounded-xl border border-white/[0.08] text-slate-400 transition hover:bg-white/[0.06] hover:text-white"
                aria-label="Next events"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div className="mt-7 flex gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition ${
                  selectedCategory === category
                    ? "bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white shadow-lg shadow-violet-500/15"
                    : "border border-white/[0.08] bg-white/[0.035] text-slate-400 hover:bg-white/[0.07] hover:text-white"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {filteredEvents.length > 0 ? (
            <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {filteredEvents.map((event) => (
                <EventCard
                  key={event.id}
                  event={event}
                  onBook={setSelectedEvent}
                  onFavorite={toggleFavorite}
                  isFavorite={favoriteIds.includes(event.id)}
                />
              ))}
            </div>
          ) : (
            <div className="mt-7 rounded-2xl border border-dashed border-white/10 px-6 py-16 text-center">
              <Search size={28} className="mx-auto text-slate-600" />
              <h3 className="mt-4 font-semibold text-white">No events found</h3>
              <p className="mt-2 text-sm text-slate-500">
                Try another search or category.
              </p>
            </div>
          )}
        </section>
      </main>

      <footer className="border-t border-white/[0.06]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <Logo />
          <p>© 2026 EventVibe. Experiences worth remembering.</p>
        </div>
      </footer>

      <BookingModal event={selectedEvent} onClose={() => setSelectedEvent(null)} />
    </div>
  );
};

export default Homepage;

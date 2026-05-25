import logo from "/assets/logo.png";

interface EventCreationPageProps {
  onCancel: () => void;
  onSave: () => void;
}

function EventCreationPage({ onCancel, onSave }: EventCreationPageProps) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#15060b] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,166,84,0.18),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.06),transparent_35%)]" />
      <div className="pointer-events-none absolute right-0 top-0 h-full w-1/2 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),transparent_55%)]" />

      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-10 py-6">
        <div className="flex items-center gap-6">
          <img src={logo} alt="Lively" className="h-11 w-auto" />
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-white/80">
            <a className="rounded-full px-4 py-2 text-orange-400 shadow-[0_8px_30px_rgba(255,132,57,0.12)]" href="#">
              Events
            </a>
            <a className="px-4 py-2 text-white/70 hover:text-white transition" href="#">
              Calendars
            </a>
            <a className="px-4 py-2 text-white/70 hover:text-white transition" href="#">
              Discover
            </a>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <button className="inline-flex items-center gap-2 rounded-2xl bg-[#3a1312] px-4 py-3 text-sm font-semibold text-[#c0392b] shadow-[0_16px_40px_rgba(255,125,69,0.16)] transition hover:bg-[#4c1b18]">
            + Create New Event
          </button>
          <button className="grid h-12 w-12 place-items-center rounded-2xl bg-[#2d1110] text-white/80 transition hover:bg-[#46201d]">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M12 4.5v2.25M6.75 4.5v2.25M17.25 4.5v2.25" strokeLinecap="round" />
              <path d="M5.25 11.25h13.5M7.5 8.25v10.5h9V8.25" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button className="grid h-12 w-12 place-items-center rounded-2xl bg-[#2d1110] text-white/80 transition hover:bg-[#46201d]">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M12 5a7 7 0 00-7 7v3.5l-.75 1.5h17.5L19 15.5V12a7 7 0 00-7-7z" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M9.5 20.5a2.5 2.5 0 005 0" strokeLinecap="round" />
            </svg>
          </button>
          <div className="h-12 w-12 overflow-hidden rounded-full border border-white/10 bg-white/5">
            <img
              src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80"
              alt="Profile"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-7xl px-10 py-10">
        <div className="mb-12 rounded-[32px] bg-white/5 p-8 shadow-[0_50px_120px_rgba(0,0,0,0.35)] backdrop-blur-xl">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-semibold text-white">Event Creation</h1>
              <p className="text-sm text-white/60">Fill in the details to start creating your own events.</p>
            </div>
            <div className="h-12 w-full max-w-sm rounded-full bg-gradient-to-r from-[#ffb5b1] to-[#ff7f7f]" />
          </div>

          <div className="grid gap-8 xl:grid-cols-[360px_1fr]">
            <div className="space-y-6">
              <div className="overflow-hidden rounded-[28px] border border-white/10 bg-[#13070b] p-4 shadow-[0_20px_50px_rgba(255,100,80,0.15)]">
                <div className="relative overflow-hidden rounded-[28px]">
                  <img
                    src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?ixlib=rb-4.0.3&auto=format&fit=crop&w=700&q=80"
                    alt="Event cover"
                    className="h-[280px] w-full object-cover"
                  />
                  <div className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#0f070b]/90 text-white">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 6v6l4 2" strokeLinecap="round" />
                      <circle cx="12" cy="12" r="9" strokeLinecap="round" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="space-y-4 rounded-[28px] border border-white/10 bg-[#13070b]/90 p-5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#211018] px-3 py-2 text-sm text-white/80">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#27b6ff]" />
                    Personal Calendar
                  </span>
                  <select className="rounded-full bg-[#1a0d12] px-4 py-2 text-sm text-white outline-none ring-1 ring-white/10">
                    <option>Personal Calendar</option>
                    <option>Work Calendar</option>
                  </select>
                </div>
                <div className="flex justify-end">
                  <select className="rounded-full bg-[#1a0d12] px-4 py-2 text-sm text-white outline-none ring-1 ring-white/10">
                    <option>Public</option>
                    <option>Private</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-[28px] bg-[#13070b] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
                <div className="mb-6 flex items-center gap-3 text-sm text-white/70">
                  <span className="h-2 w-2 rounded-full bg-[#27b6ff]" />
                  <span>Event Name</span>
                </div>
                <input
                  type="text"
                  placeholder="Event Name"
                  className="w-full rounded-3xl bg-[#1a0d12] px-5 py-4 text-white outline-none ring-1 ring-white/10 placeholder:text-white/40"
                />

                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  <div className="rounded-3xl bg-[#1a0d12] p-4 ring-1 ring-white/10">
                    <p className="text-xs uppercase tracking-[0.2em] text-white/50">Start Date & Time</p>
                    <p className="mt-3 text-sm text-white">Wed, Mar 17, 2026</p>
                    <p className="mt-1 text-sm text-white/70">08:30 AM</p>
                  </div>
                  <div className="rounded-3xl bg-[#1a0d12] p-4 ring-1 ring-white/10">
                    <p className="text-xs uppercase tracking-[0.2em] text-white/50">End Date & Time</p>
                    <p className="mt-3 text-sm text-white">Sun, Mar 20, 2026</p>
                    <p className="mt-1 text-sm text-white/70">08:30 AM</p>
                  </div>
                </div>

                <div className="mt-6 rounded-3xl bg-[#1a0d12] p-4 ring-1 ring-white/10">
                  <div className="flex items-center justify-between text-sm text-white/50">
                    <span>Add Event Location</span>
                    <span>Offline location or virtual link</span>
                  </div>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-3 rounded-[28px] bg-[#13070b] p-5 ring-1 ring-white/10">
                  <p className="text-xs uppercase tracking-[0.2em] text-white/50">Event Description</p>
                  <textarea className="h-32 w-full rounded-3xl bg-[#1a0d12] p-4 text-white outline-none ring-1 ring-white/10 placeholder:text-white/40" placeholder="Type in your Description"></textarea>
                </div>
                <div className="space-y-3 rounded-[28px] bg-[#13070b] p-5 ring-1 ring-white/10">
                  <p className="text-xs uppercase tracking-[0.2em] text-white/50">Category of Event</p>
                  <select className="w-full rounded-3xl bg-[#1a0d12] px-4 py-4 text-sm text-white outline-none ring-1 ring-white/10">
                    <option>Select Category</option>
                  </select>
                  <p className="text-xs uppercase tracking-[0.2em] text-white/50">Capacity of Event</p>
                  <select className="w-full rounded-3xl bg-[#1a0d12] px-4 py-4 text-sm text-white outline-none ring-1 ring-white/10">
                    <option>Select Capacity</option>
                  </select>
                </div>
              </div>

              <div className="space-y-5 rounded-[28px] bg-[#13070b] p-5 ring-1 ring-white/10">
                <div className="flex items-center gap-3 text-sm text-white/70">
                  <span className="h-2 w-2 rounded-full bg-[#27b6ff]" />
                  <span>Payments</span>
                </div>
                <div className="flex gap-3">
                  <button className="rounded-full bg-[#1a0d12] px-5 py-3 text-sm text-white">Yes</button>
                  <button className="rounded-full bg-[#1a0d12] px-5 py-3 text-sm text-white/70">No</button>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <input className="w-full rounded-3xl bg-[#1a0d12] px-4 py-4 text-white outline-none ring-1 ring-white/10" placeholder="Payment Name" />
                  <div className="rounded-3xl bg-[#1a0d12] p-4 ring-1 ring-white/10">
                    <p className="text-sm text-white/70">NGN (₦)</p>
                    <p className="mt-2 text-xl font-semibold text-white">00.00</p>
                  </div>
                </div>
                <button className="text-sm text-[#f9b48a]">+ Add another payment category</button>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
            <button onClick={onCancel} className="rounded-3xl border border-white/10 bg-transparent px-8 py-4 text-sm text-white/80 transition hover:bg-white/5">
              Cancel
            </button>
            <button onClick={onSave} className="rounded-3xl bg-[#c0392b] px-8 py-4 text-sm font-semibold text-white shadow-[0_25px_60px_rgba(192,57,43,0.35)] transition hover:bg-[#dc4838]">
              Create Event
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default EventCreationPage;

import logo from "/assets/logo.png";

function EventOverviewPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0f0709] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,166,84,0.12),transparent_18%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.03),transparent_35%)]" />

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
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-semibold">The NEW BREED, WOTHSMFLX</h1>
            <p className="mt-2 text-sm text-white/60">Wednesday, March 17, 2026 at 08:30 AM, GMT +00:00 • Public</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="rounded-md bg-white/6 px-4 py-2 text-sm">Share Event</button>
            <button className="rounded-md bg-white/6 px-4 py-2 text-sm">Invite Guests</button>
            <button className="rounded-md bg-white/6 px-4 py-2 text-sm">Event Page</button>
          </div>
        </div>

        <div className="grid gap-8 xl:grid-cols-[1fr_420px]">
          <div className="space-y-6">
            <div className="rounded-[12px] border border-white/6 bg-[#10080a] p-6">
              <h2 className="mb-4 text-lg font-semibold">Event Details</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#1e0f13] text-sm font-semibold">17
                    <span className="sr-only">Date</span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Wednesday, March 17, 2026</p>
                    <p className="text-sm text-white/70">08:30 AM - Mar 20, 04:30 PM GMT +00:00</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#1e0f13] text-sm font-semibold">📍</div>
                  <div>
                    <p className="text-sm font-semibold">12, Akin Osiyeimi Street</p>
                    <p className="text-sm text-white/70">Allen, Ikeja 1037374, Lagos, Nigeria</p>
                    <p className="mt-3 text-xs text-white/50">This address is shown publicly on the event page</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between">
                <button className="rounded-xl bg-[#1a0d12] px-5 py-2 text-sm">Check In Guests</button>
                <div className="flex gap-3">
                  <button className="rounded-xl bg-white/5 px-4 py-2 text-sm">Edit Event</button>
                  <button className="rounded-xl bg-white/5 px-4 py-2 text-sm">Change Photo</button>
                </div>
              </div>
            </div>

            <div className="rounded-[12px] border border-white/6 bg-[#0f0709] p-6">
              <h3 className="mb-3 text-lg font-semibold">Invites</h3>
              <div className="rounded-lg border border-white/6 bg-[#12080a] p-8 text-center text-white/60">
                <p className="mb-3">No Invites Sent</p>
                <p className="mb-6 text-sm text-white/50">You can invite subscribers, contacts and past guests to this event.</p>
                <button className="rounded-full bg-[#1a0d12] px-4 py-2 text-sm">+ Invite Guests</button>
              </div>
            </div>

            <div className="rounded-[12px] border border-white/6 bg-[#0f0709] p-6">
              <h3 className="mb-3 text-lg font-semibold">Hosts</h3>
              <div className="flex items-center justify-between rounded-lg bg-[#12080a] p-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 overflow-hidden rounded-full bg-white/5" />
                  <div>
                    <p className="text-sm font-semibold">Lively Meetings</p>
                    <p className="text-sm text-white/60">Host</p>
                  </div>
                </div>
                <button className="rounded-full bg-white/6 px-3 py-2 text-sm">+ Add Host</button>
              </div>
            </div>
          </div>

          <aside className="rounded-[20px] border border-white/6 bg-gradient-to-br from-[#3b1212]/60 to-[#b84b4b]/30 p-6 shadow-[0_30px_60px_rgba(0,0,0,0.5)]">
            <div className="flex gap-4">
              <img src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="event" className="h-32 w-32 rounded-lg object-cover" />
              <div className="flex-1">
                <h4 className="text-lg font-semibold">The NEW BREED, WOTHSMFLX</h4>
                <p className="mt-2 text-sm text-white/70">Wednesday, March 17, 2026 • 08:30 AM</p>
                <p className="mt-3 text-sm text-white/70">12, Akin Osiyeimi Street</p>
              </div>
            </div>

            <div className="mt-5 rounded-lg bg-white/6 p-4">
              <p className="text-sm font-semibold">Hosted by</p>
              <p className="mt-1 text-sm text-white/70">Lively Meetings</p>
              <div className="mt-3 rounded-md bg-[#1a0d12] p-3 text-sm">No Approval Required</div>
            </div>

            <div className="mt-4 flex gap-3">
              <button className="flex-1 rounded-full bg-[#1a0d12] px-4 py-3 text-sm">Share This Event</button>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}

export default EventOverviewPage;

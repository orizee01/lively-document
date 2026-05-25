import logo from "/assets/logo.png";

interface EventsPageProps {
  onLogout: () => void;
  onCreateEvent: () => void;
}

function EventsPage({ onLogout, onCreateEvent }: EventsPageProps) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#15060b] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,166,84,0.18),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.08),transparent_35%)]" />
      <div className="pointer-events-none absolute right-0 top-0 h-full w-1/2 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.06),transparent_30%),linear-gradient(180deg,transparent_10,rgba(255,255,255,0.04))]" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-full max-w-5xl bg-[linear-gradient(180deg,transparent_10,rgba(255,255,255,0.02))]" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-[420px] opacity-40">
        <svg viewBox="0 0 800 600" className="h-full w-full" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g stroke="rgba(255,255,255,0.12)" strokeWidth="1">
            {Array.from({ length: 20 }).map((_, index) => (
              <line key={index} x1={800} y1={index * 32} x2={420} y2={index * 32} />
            ))}
          </g>
        </svg>
      </div>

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
          <button onClick={onCreateEvent} className="inline-flex items-center gap-2 rounded-2xl bg-[#3a1312] px-4 py-3 text-sm font-semibold text-[#c0392b] shadow-[0_16px_40px_rgba(255,125,69,0.16)] transition hover:bg-[#4c1b18]">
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
          <button onClick={onLogout} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/90 transition hover:bg-white/10">
            Logout
          </button>
          <div className="h-12 w-12 overflow-hidden rounded-full border border-white/10 bg-white/5">
            <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80" alt="Profile" className="h-full w-full object-cover" />
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-7xl px-10 pb-16">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <h1 className="text-5xl font-semibold tracking-tight text-white">
              <span className="text-orange-400">Your Events,</span>{" "}
              <span className="text-white">Olivia</span>
            </h1>
          </div>

          <div className="flex items-center justify-end gap-3">
            <button className="grid h-12 w-12 place-items-center rounded-full border border-white/10 bg-white/5 text-white/80 transition hover:bg-white/10">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
                <circle cx="10" cy="10" r="6" strokeLinecap="round" />
              </svg>
            </button>
            <div className="flex gap-0">
              <button className="rounded-l-lg bg-white text-[#1f0508] px-5 py-3 text-sm font-semibold shadow-[0_16px_30px_rgba(255,162,84,0.2)]">
                Upcoming Events
              </button>
              <button className="rounded-r-lg border border-white/10 bg-transparent px-5 py-3 text-sm text-white/70 hover:text-white transition">
                Past Events
              </button>
            </div>
          </div>
        </div>

          <div className="mt-16 flex flex-col items-center gap-8 text-center">
          <div className="flex h-40 w-40 items-center justify-center rounded-[40px] border border-white/10 bg-white/5 shadow-[0_40px_90px_rgba(255,144,88,0.16)]">
            <svg viewBox="0 0 80 80" className="h-16 w-16 text-orange-300" fill="none" stroke="currentColor" strokeWidth="2.5">
              <rect x="12" y="18" width="56" height="44" rx="8" />
              <path d="M20 18V12h8M52 18V12h8" strokeLinecap="round" />
              <path d="M20 32h40M20 44h40" strokeLinecap="round" />
              <circle cx="57" cy="55" r="5" fill="currentColor" />
              <path d="M57 51v6" strokeLinecap="round" />
            </svg>
          </div>
          <div className="max-w-2xl space-y-4">
            <h2 className="text-4xl font-semibold text-white">No Events Created</h2>
            <p className="text-base leading-8 text-white/70">
              You have no upcoming events on your event list.<br />Try creating one.<br />
            </p>
            <div className="flex flex-col items-center gap-3">
              <button onClick={onCreateEvent} className="mx-auto rounded-[24px] bg-[#c0392b] px-10 py-4 text-sm font-semibold text-white shadow-[0_25px_60px_rgba(192,57,43,0.35)] transition hover:bg-[#dc4838]">
                + Create New Event
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default EventsPage;

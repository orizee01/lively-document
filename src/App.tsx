import { useState } from "react";
import EventCreationPage from "./pages/EventCreationPage";
import EventsPage from "./pages/EventsPage";
import LivelyLoginPage from "./pages/LivelyLoginPage";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [view, setView] = useState<"login" | "events" | "create">("login");

  if (!isLoggedIn) {
    return (
      <LivelyLoginPage
        onLogin={() => {
          setIsLoggedIn(true);
          setView("events");
        }}
      />
    );
  }

  if (view === "create") {
    return (
      <EventCreationPage
        onCancel={() => setView("events")}
        onSave={() => setView("events")}
      />
    );
  }

  return (
    <EventsPage
      onLogout={() => {
        setIsLoggedIn(false);
        setView("login");
      }}
      onCreateEvent={() => setView("create")}
    />
  );
}

export default App;

import Navbar from "../components/Navbar";
import PageBanner from "../components/PageBanner";
import EventCard from "../components/EventCard";
import BookShelfFooter from "../components/BookShelfFooter";
import { initialEvents } from "../data/events";

// Capture 1 : BOOK-32 · US-14 Consulter les événements
export default function EventsPage() {
  return (
    <>
      <Navbar />
      <PageBanner
        title="Événements"
        subtitle="Découvrez les rencontres organisées par la communauté Book Club."
        badge={`${initialEvents.length} événements à venir`}
      />
      <main className="pub-main">
        <div className="pub-grid">
          {initialEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </main>
      <BookShelfFooter />
    </>
  );
}

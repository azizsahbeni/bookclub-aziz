import Icon from "./Icon";
import { monthShort, dayNumber } from "../utils/date";

export default function EventCard({ event }) {
  return (
    <article className="pub-card">
      <div className="date-chip">
        <span>{monthShort(event.date)}</span>
        <strong>{dayNumber(event.date)}</strong>
      </div>
      <div className="pub-info">
        <h3>{event.title}</h3>
        <p className="meta-row">
          <span className="meta"><Icon name="clock" size={14} /> {event.time}</span>
          <span className="meta"><Icon name="pin" size={14} /> {event.place}</span>
        </p>
        <p className="pub-desc">{event.description}</p>
      </div>
    </article>
  );
}

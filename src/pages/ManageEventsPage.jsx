import { useState } from "react";
import Navbar from "../components/Navbar";
import PageBanner from "../components/PageBanner";
import BookShelfFooter from "../components/BookShelfFooter";
import Icon from "../components/Icon";
import { initialEvents } from "../data/events";
import { monthShort, dayNumber } from "../utils/date";

const EMPTY = { title: "", date: "", time: "", place: "", description: "" };

// Capture 2 : BOOK-35 · US-18 Gérer les événements
export default function ManageEventsPage() {
  const [events, setEvents] = useState(initialEvents);
  const [form, setForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  const sorted = [...events].sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const resetForm = () => {
    setForm(EMPTY);
    setEditingId(null);
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.date) {
      setError("Le titre et la date sont obligatoires.");
      return;
    }
    if (editingId) {
      setEvents(events.map((ev) => (ev.id === editingId ? { ...form, id: editingId } : ev)));
    } else {
      setEvents([...events, { ...form, id: Date.now() }]);
    }
    resetForm();
  };

  const handleEdit = (ev) => {
    setForm({ title: ev.title, date: ev.date, time: ev.time, place: ev.place, description: ev.description });
    setEditingId(ev.id);
    setError("");
  };

  const handleDelete = (ev) => {
    if (!window.confirm(`Supprimer « ${ev.title} » ?`)) return;
    setEvents(events.filter((e) => e.id !== ev.id));
    if (editingId === ev.id) resetForm();
  };

  return (
    <>
      <Navbar admin />
      <PageBanner
        title="Gestion des événements"
        subtitle="Créez, modifiez ou supprimez les événements de la communauté."
        badge={`${events.length} événement${events.length > 1 ? "s" : ""}`}
      />
      <main className="admin-main">
        <section className="card form-card">
          <h2>{editingId ? "Modifier l’événement" : "Créer un événement"}</h2>
          <form onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor="title">Titre (obligatoire)</label>
              <input id="title" name="title" placeholder="Titre de l’événement" value={form.title} onChange={handleChange} />
            </div>
            <div className="row">
              <div className="field">
                <label htmlFor="date">Date</label>
                <input id="date" name="date" type="date" value={form.date} onChange={handleChange} />
              </div>
              <div className="field">
                <label htmlFor="time">Heure</label>
                <input id="time" name="time" type="time" value={form.time} onChange={handleChange} />
              </div>
            </div>
            <div className="field">
              <label htmlFor="place">Lieu</label>
              <input id="place" name="place" placeholder="Lieu ou lien en ligne" value={form.place} onChange={handleChange} />
            </div>
            <div className="field">
              <label htmlFor="description">Description</label>
              <textarea id="description" name="description" rows="4" placeholder="Décrivez l’événement"
                value={form.description} onChange={handleChange} />
            </div>
            {error && <p className="field-error">{error}</p>}
            <button className="btn btn-primary btn-block">
              {!editingId && <Icon name="plus" />}
              {editingId ? "Enregistrer les modifications" : "Publier l’événement"}
            </button>
            {editingId && (
              <button type="button" className="btn btn-ghost btn-block" onClick={resetForm}>
                Annuler la modification
              </button>
            )}
          </form>
        </section>

        <section className="card list-card">
          <ul className="admin-list">
            {sorted.map((ev) => (
              <li key={ev.id} className={`admin-item ${editingId === ev.id ? "is-editing" : ""}`}>
                <div className="date-chip">
                  <span>{monthShort(ev.date)}</span>
                  <strong>{dayNumber(ev.date)}</strong>
                </div>
                <div className="admin-info">
                  <h3>{ev.title}</h3>
                  <p className="meta-row">
                    {ev.time && <span className="meta"><Icon name="clock" size={14} /> {ev.time}</span>}
                    {ev.place && <span className="meta"><Icon name="pin" size={14} /> {ev.place}</span>}
                  </p>
                </div>
                <div className="admin-actions">
                  <button className="btn btn-outline btn-sm" onClick={() => handleEdit(ev)}>
                    <Icon name="edit" size={14} /> Modifier
                  </button>
                  <button className="btn btn-outline-danger btn-sm" onClick={() => handleDelete(ev)}>
                    <Icon name="trash" size={14} /> Supprimer
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <BookShelfFooter />
    </>
  );
}

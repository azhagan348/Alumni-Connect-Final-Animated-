import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function EventDetails() {
  const { id } = useParams();
  const { role } = useAuth();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({});

  useEffect(() => {
    loadEvent();
  }, [id]);

  async function loadEvent() {
    const snap = await getDoc(doc(db, "events", id));
    if (snap.exists()) {
      setEvent({ id: snap.id, ...snap.data() });
      setForm(snap.data());
    }
    setLoading(false);
  }

  async function handleSave(e) {
    e.preventDefault();
    await updateDoc(doc(db, "events", id), form);
    setEvent({ ...event, ...form });
    setEditing(false);
  }

  if (loading) return <div className="p-6">Loading...</div>;
  if (!event) return <div className="p-6">Event not found.</div>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-blue-600 mb-4">{event.title}</h1>

      {/* Photo */}
      {event.photoUrl && (
        <img
          src={event.photoUrl}
          alt={event.title}
          className="w-full max-h-96 object-cover rounded-lg mb-4"
        />
      )}

      {/* Event Details */}
      {!editing ? (
        <div className="space-y-2 text-gray-800">
          {event.date && <p><strong>Date:</strong> {event.date}</p>}
          {event.type && <p><strong>Type:</strong> {event.type}</p>}
          {event.domain && <p><strong>Domain:</strong> {event.domain}</p>}
          {event.location && <p><strong>Location:</strong> {event.location}</p>}
          {event.organizer && <p><strong>Organizer:</strong> {event.organizer}</p>}

          {/* Description with Markdown */}
          {event.description && (
            <div className="mt-4 prose prose-blue">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {event.description}
              </ReactMarkdown>
            </div>
          )}
        </div>
      ) : (
        <form onSubmit={handleSave} className="space-y-3">
          <input
            type="text"
            placeholder="Title"
            value={form.title || ""}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="border p-2 w-full text-black rounded"
            required
          />
          <input
            type="date"
            value={form.date || ""}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            className="border p-2 w-full text-black rounded"
            required
          />
          <input
            type="text"
            placeholder="Type"
            value={form.type || ""}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
            className="border p-2 w-full text-black rounded"
          />
          <input
            type="text"
            placeholder="Domain"
            value={form.domain || ""}
            onChange={(e) => setForm({ ...form, domain: e.target.value })}
            className="border p-2 w-full text-black rounded"
          />
          <input
            type="text"
            placeholder="Location"
            value={form.location || ""}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            className="border p-2 w-full text-black rounded"
          />
          <input
            type="text"
            placeholder="Organizer"
            value={form.organizer || ""}
            onChange={(e) => setForm({ ...form, organizer: e.target.value })}
            className="border p-2 w-full text-black rounded"
          />
          <input
            type="text"
            placeholder="Photo URL"
            value={form.photoUrl || ""}
            onChange={(e) => setForm({ ...form, photoUrl: e.target.value })}
            className="border p-2 w-full text-black rounded"
          />
          <textarea
            placeholder="Write your content in Markdown (bold **text**, italic *text*, lists, links, etc.)"
            value={form.description || ""}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="border p-2 w-full text-black rounded min-h-[200px]"
          />
          <div className="flex gap-2">
            <button
              type="button"
              className="bg-gray-400 px-3 py-1 rounded"
              onClick={() => setEditing(false)}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-blue-600 text-white px-3 py-1 rounded"
            >
              Save
            </button>
          </div>
        </form>
      )}

      {/* Admin Edit button */}
      {role === "admin" && !editing && (
        <button
          className="mt-4 bg-yellow-500 px-3 py-1 rounded hover:bg-yellow-600"
          onClick={() => setEditing(true)}
        >
          Edit
        </button>
      )}
    </div>
  );
}

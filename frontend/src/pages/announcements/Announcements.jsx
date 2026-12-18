import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { CATEGORIES, getAnnouncements } from "../../api/announcementApi";
import "./announcements.css";

export default function Announcements() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    getAnnouncements()
      .then(setItems)
      .catch(() => setError("Failed to load announcements"))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter(
      (a) =>
        (category === "All" || a.category === category) &&
        (a.title.toLowerCase().includes(q) || a.content.toLowerCase().includes(q))
    );
  }, [items, search, category]);

  if (loading) return <p className="state">Loading announcements...</p>;
  if (error) return <p className="state error">{error}</p>;

  return (
    <div className="page">
      <h2>Announcements</h2>

      <div className="toolbar">
        <input
          type="text"
          placeholder="Search announcements..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="All">All Categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <p className="state">No announcements found.</p>
      ) : (
        <div className="card-grid">
          {filtered.map((a) => (
            <div className="card" key={a.id}>
              <span className={`tag tag-${a.category.toLowerCase()}`}>{a.category}</span>
              <h3>{a.title}</h3>
              <p className="muted">{a.content.slice(0, 100)}...</p>
              <small>
                {a.author} • {new Date(a.createdAt).toLocaleDateString()}
              </small>
              <Link to={`/announcements/${a.id}`} className="btn">
                Read more
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
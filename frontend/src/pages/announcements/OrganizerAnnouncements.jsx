import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { deleteAnnouncement, getAnnouncements } from "../../api/announcementApi";
import "./announcements.css";

export default function OrganizerAnnouncements() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getAnnouncements()
      .then(setItems)
      .catch(() => setError("Failed to load announcements"))
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this announcement?")) return;
    try {
      await deleteAnnouncement(id);
      setItems((prev) => prev.filter((a) => a.id !== id));
    } catch {
      alert("Delete failed. Try again.");
    }
  };

  if (loading) return <p className="state">Loading...</p>;
  if (error) return <p className="state error">{error}</p>;

  return (
    <div className="page">
      <div className="row-between">
        <h2>Manage Announcements</h2>
        <Link to="/organizer/announcements/create" className="btn">
          + Create Announcement
        </Link>
      </div>

      {items.length === 0 ? (
        <p className="state">No announcements yet. Create one!</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Category</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((a) => (
                <tr key={a.id}>
                  <td>{a.title}</td>
                  <td>{a.category}</td>
                  <td>{new Date(a.createdAt).toLocaleDateString()}</td>
                  <td className="actions">
                    <Link to={`/organizer/announcements/${a.id}/edit`} className="btn small">
                      Edit
                    </Link>
                    <button className="btn small danger" onClick={() => handleDelete(a.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
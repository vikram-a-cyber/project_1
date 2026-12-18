import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getAnnouncement } from "../../api/announcementApi";
import "./announcements.css";

export default function AnnouncementDetails() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getAnnouncement(id)
      .then(setItem)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="state">Loading...</p>;
  if (error) return <p className="state error">{error}</p>;

  return (
    <div className="page narrow">
      <Link to="/announcements" className="link-btn">
        ← Back to announcements
      </Link>
      <div className="card detail">
        <span className={`tag tag-${item.category.toLowerCase()}`}>{item.category}</span>
        <h2>{item.title}</h2>
        <small>
          Posted by {item.author} on {new Date(item.createdAt).toLocaleString()}
        </small>
        <p className="content">{item.content}</p>
      </div>
    </div>
  );
}
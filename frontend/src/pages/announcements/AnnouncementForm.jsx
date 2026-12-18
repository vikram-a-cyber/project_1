import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  CATEGORIES,
  createAnnouncement,
  getAnnouncement,
  updateAnnouncement,
} from "../../api/announcementApi";
import { useNotifications } from "../../context/NotificationContext";
import "./announcements.css";

const empty = { title: "", category: "General", content: "" };

export default function AnnouncementForm() {
  const { id } = useParams(); // present => edit mode
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const { addNotification } = useNotifications();

  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [apiError, setApiError] = useState("");

  useEffect(() => {
    if (!isEdit) return;
    getAnnouncement(id)
      .then(({ title, category, content }) => setForm({ title, category, content }))
      .catch((e) => setApiError(e.message))
      .finally(() => setLoading(false));
  }, [id, isEdit]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const err = {};
    if (form.title.trim().length < 5) err.title = "Title must be at least 5 characters";
    if (!form.category) err.category = "Select a category";
    if (form.content.trim().length < 20) err.content = "Content must be at least 20 characters";
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSaving(true);
    setApiError("");
    try {
      if (isEdit) {
        await updateAnnouncement(id, form);
      } else {
        const created = await createAnnouncement(form);
        // announcement notification for students
        await addNotification({
          type: "announcement",
          message: `New announcement: ${created.title}`,
          link: `/announcements/${created.id}`,
        });
      }
      navigate("/organizer/announcements");
    } catch {
      setApiError("Something went wrong. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="state">Loading...</p>;

  return (
    <div className="page narrow">
      <h2>{isEdit ? "Edit Announcement" : "Create Announcement"}</h2>
      {apiError && <p className="state error">{apiError}</p>}

      <form onSubmit={handleSubmit} className="form" noValidate>
        <label>Title</label>
        <input name="title" value={form.title} onChange={handleChange} placeholder="Announcement title" />
        {errors.title && <span className="err">{errors.title}</span>}

        <label>Category</label>
        <select name="category" value={form.category} onChange={handleChange}>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        {errors.category && <span className="err">{errors.category}</span>}

        <label>Content</label>
        <textarea name="content" rows="6" value={form.content} onChange={handleChange} placeholder="Write the announcement..." />
        {errors.content && <span className="err">{errors.content}</span>}

        <div className="row-gap">
          <button type="submit" className="btn" disabled={saving}>
            {saving ? "Saving..." : isEdit ? "Update" : "Publish"}
          </button>
          <button type="button" className="btn secondary" onClick={() => navigate(-1)}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
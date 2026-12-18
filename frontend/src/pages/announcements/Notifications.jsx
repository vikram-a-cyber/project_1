import { useNavigate } from "react-router-dom";
import { useNotifications } from "../../context/NotificationContext";
import "./announcements.css";

export default function Notifications() {
  const { notifications, unreadCount, loading, error, markAsRead, markAllAsRead } = useNotifications();
  const navigate = useNavigate();

  if (loading) return <p className="state">Loading notifications...</p>;
  if (error) return <p className="state error">{error}</p>;

  return (
    <div className="page narrow">
      <div className="row-between">
        <h2>Notifications {unreadCount > 0 && <span className="bell-badge static">{unreadCount}</span>}</h2>
        {unreadCount > 0 && (
          <button className="btn small" onClick={markAllAsRead}>
            Mark all as read
          </button>
        )}
      </div>

      {notifications.length === 0 ? (
        <p className="state">You're all caught up 🎉</p>
      ) : (
        <ul className="notif-list">
          {notifications.map((n) => (
            <li key={n.id} className={n.read ? "" : "unread"}>
              <div onClick={() => { markAsRead(n.id); navigate(n.link); }}>
                <span className="tag">{n.type}</span>
                <p>{n.message}</p>
                <small>{new Date(n.createdAt).toLocaleString()}</small>
              </div>
              {!n.read && (
                <button className="link-btn" onClick={() => markAsRead(n.id)}>
                  Mark as read
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
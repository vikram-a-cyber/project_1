import { Link, Navigate, Route, Routes } from "react-router-dom";
import NotificationBell from "./components/NotificationBell";
import Announcements from "./pages/announcements/Announcements";
import AnnouncementDetails from "./pages/announcements/AnnouncementDetails";
import OrganizerAnnouncements from "./pages/announcements/OrganizerAnnouncements";
import AnnouncementForm from "./pages/announcements/AnnouncementForm";
import Notifications from "./pages/announcements/Notifications";

export default function App() {
  return (
    <>
      <nav style={{ display: "flex", gap: 16, padding: 12, alignItems: "center", borderBottom: "1px solid #ddd" }}>
        <strong>CampusConnect</strong>
        <Link to="/announcements">Announcements</Link>
        <Link to="/organizer/announcements">Organizer</Link>
        <div style={{ marginLeft: "auto" }}>
          <NotificationBell />
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Navigate to="/announcements" replace />} />
        <Route path="/announcements" element={<Announcements />} />
        <Route path="/announcements/:id" element={<AnnouncementDetails />} />
        <Route path="/organizer/announcements" element={<OrganizerAnnouncements />} />
        <Route path="/organizer/announcements/create" element={<AnnouncementForm />} />
        <Route path="/organizer/announcements/:id/edit" element={<AnnouncementForm />} />
        <Route path="/notifications" element={<Notifications />} />
      </Routes>
    </>
  );
}
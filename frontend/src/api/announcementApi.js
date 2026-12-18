export const CATEGORIES = ["General", "Academic", "Events", "Placement", "Urgent"];

const KEY_A = "cc_announcements";
const KEY_N = "cc_notifications";

const delay = (ms = 300) => new Promise((r) => setTimeout(r, ms));
const read = (k, fb) => {
  try {
    const v = JSON.parse(localStorage.getItem(k));
    return v ?? fb;
  } catch {
    return fb;
  }
};
const write = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

const seedAnnouncements = [
  {
    id: "a1",
    title: "Mid-Semester Exam Timetable Released",
    category: "Academic",
    content: "The mid-semester exam timetable is now available. Please check your department notice board and report 15 minutes before the exam.",
    author: "Exam Cell",
    createdAt: "2026-09-20T09:00:00Z",
  },
  {
    id: "a2",
    title: "Tech Fest 2026 Registrations Open",
    category: "Events",
    content: "Registrations for the annual Tech Fest are open. Last date to register is 5th October. Visit the Events page to register.",
    author: "Event Committee",
    createdAt: "2026-09-22T11:30:00Z",
  },
  {
    id: "a3",
    title: "Campus Placement Drive - Next Week",
    category: "Placement",
    content: "A placement drive will be conducted next Tuesday. Eligible students must carry their resume and ID card.",
    author: "Placement Cell",
    createdAt: "2026-09-25T08:15:00Z",
  },
  {
    id: "a4",
    title: "Library Closed on Saturday",
    category: "Urgent",
    content: "The central library will remain closed this Saturday due to maintenance work.",
    author: "Library",
    createdAt: "2026-09-26T14:00:00Z",
  },
];

const seedNotifications = [
  {
    id: "n1",
    type: "announcement",
    message: "New announcement: Library Closed on Saturday",
    link: "/announcements/a4",
    read: false,
    createdAt: "2026-09-26T14:00:00Z",
  },
  {
    id: "n2",
    type: "registration",
    message: "You have successfully registered for Tech Fest 2026",
    link: "/my-events",
    read: false,
    createdAt: "2026-09-23T10:00:00Z",
  },
  {
    id: "n3",
    type: "announcement",
    message: "New announcement: Campus Placement Drive - Next Week",
    link: "/announcements/a3",
    read: true,
    createdAt: "2026-09-25T08:15:00Z",
  },
];

const getA = () => {
  let d = read(KEY_A, null);
  if (!d) {
    d = seedAnnouncements;
    write(KEY_A, d);
  }
  return d;
};
const getN = () => {
  let d = read(KEY_N, null);
  if (!d) {
    d = seedNotifications;
    write(KEY_N, d);
  }
  return d;
};

/* ---------- Announcements ---------- */
export async function getAnnouncements() {
  await delay();
  return [...getA()].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export async function getAnnouncement(id) {
  await delay(200);
  const found = getA().find((a) => a.id === id);
  if (!found) throw new Error("Announcement not found");
  return found;
}

export async function createAnnouncement(data) {
  await delay();
  const item = { ...data, id: uid(), author: data.author || "Organizer", createdAt: new Date().toISOString() };
  write(KEY_A, [item, ...getA()]);
  return item;
}

export async function updateAnnouncement(id, data) {
  await delay();
  const list = getA().map((a) => (a.id === id ? { ...a, ...data } : a));
  write(KEY_A, list);
  return list.find((a) => a.id === id);
}

export async function deleteAnnouncement(id) {
  await delay();
  write(KEY_A, getA().filter((a) => a.id !== id));
  return true;
}

/* ---------- Notifications ---------- */
export async function getNotifications() {
  await delay(200);
  return [...getN()].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export async function addNotification(data) {
  const item = { id: uid(), read: false, createdAt: new Date().toISOString(), link: "/notifications", ...data };
  write(KEY_N, [item, ...getN()]);
  return item;
}

export async function markNotificationRead(id) {
  write(KEY_N, getN().map((n) => (n.id === id ? { ...n, read: true } : n)));
}

export async function markAllNotificationsRead() {
  write(KEY_N, getN().map((n) => ({ ...n, read: true })));
}
const STORAGE_KEY = "ossi.notes.v1";

const form = document.querySelector("#note-form");
const input = document.querySelector("#note-input");
const charCount = document.querySelector("#char-count");
const list = document.querySelector("#note-list");
const empty = document.querySelector("#empty-state");

function loadNotes() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveNotes(notes) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}

function formatTime(iso) {
  try {
    return new Intl.DateTimeFormat("ja-JP", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function render() {
  const notes = loadNotes();
  list.innerHTML = "";

  for (const note of notes) {
    const item = document.createElement("li");
    const time = document.createElement("time");
    time.dateTime = note.createdAt;
    time.textContent = formatTime(note.createdAt);
    const body = document.createElement("p");
    body.textContent = note.text;
    item.append(time, body);
    list.append(item);
  }

  empty.classList.toggle("is-hidden", notes.length > 0);
}

function updateCount() {
  charCount.textContent = `${input.value.length} / 120`;
}

input.addEventListener("input", updateCount);

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  const notes = loadNotes();
  notes.unshift({
    id: crypto.randomUUID(),
    text,
    createdAt: new Date().toISOString(),
  });
  saveNotes(notes.slice(0, 20));
  input.value = "";
  updateCount();
  render();
});

updateCount();
render();

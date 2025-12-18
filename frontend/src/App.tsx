import { useEffect, useState } from "react";
import { apiFetch } from "./api";
import type { WatchItem } from "./types";
import WatchItemRow from "./components/WatchItemRow";




/* =======================
   COMPONENTE
======================= */
function App() {
  /* ---------- AUTH ---------- */
  const [userId, setUserId] = useState<number | null>(null);
  const [email, setEmail] = useState("test@example.com");
  const [password, setPassword] = useState("password123");
  const [error, setError] = useState<string | null>(null);

  /* ---------- WATCHLIST ---------- */
  const [items, setItems] = useState<WatchItem[]>([]);

  /* ---------- CREATE FORM ---------- */
  const [title, setTitle] = useState("");
  const [type, setType] = useState<"FILM" | "SERIE">("FILM");
  const [rating, setRating] = useState<number | "">("");
  const [notes, setNotes] = useState("");

  /* ---------- INLINE EDIT ---------- */
  const [drafts, setDrafts] = useState<
    Record<number, { rating: number | ""; notes: string }>
  >({});

  /* =======================
     EFFECTS
  ======================= */

  // verifica sessione all'avvio
  useEffect(() => {
    apiFetch<{ userId: number }>("/user/me")
      .then((data) => setUserId(data.userId))
      .catch(() => setUserId(null));
  }, []);

  // carica watchlist quando loggato
  useEffect(() => {
    if (!userId) {
      setItems([]);
      return;
    }

    apiFetch<WatchItem[]>("/watchlist")
      .then(setItems)
      .catch(() => setItems([]));
  }, [userId]);

  /* =======================
     AUTH
  ======================= */
  async function handleLogin() {
    setError(null);
    try {
      const res = await apiFetch<{ userId: number }>("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      setUserId(res.userId);
    } catch {
      setError("Login fallito");
    }
  }

  async function handleLogout() {
    setError(null);
    try {
      await apiFetch("/auth/logout", { method: "POST" });
      setUserId(null);
    } catch {
      setError("Logout fallito");
    }
  }

  /* =======================
     CREATE
  ======================= */
  async function handleCreate() {
    setError(null);
    try {
      const newItem = await apiFetch<WatchItem>("/watchlist", {
        method: "POST",
        body: JSON.stringify({
          title,
          type,
          rating: rating === "" ? undefined : rating,
          notes: notes || undefined,
        }),
      });

      setItems((prev) => [...prev, newItem]);
      setTitle("");
      setType("FILM");
      setRating("");
      setNotes("");
    } catch {
      setError("Creazione fallita");
    }
  }

  /* =======================
     INLINE EDIT
  ======================= */
  function startEdit(item: WatchItem) {
    setDrafts((prev) => ({
      ...prev,
      [item.id]: {
        rating: item.rating ?? "",
        notes: item.notes ?? "",
      },
    }));
  }

  function cancelEdit(id: number) {
    setDrafts((prev) => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });
  }

  async function saveEdit(id: number) {
    setError(null);
    const d = drafts[id];
    if (!d) return;

    try {
      const updated = await apiFetch<WatchItem>(`/watchlist/${id}`, {
        method: "PATCH",
        body: JSON.stringify({
          rating: d.rating === "" ? undefined : d.rating,
          notes: d.notes === "" ? undefined : d.notes,
        }),
      });

      setItems((prev) =>
        prev.map((it) => (it.id === id ? updated : it))
      );
      cancelEdit(id);
    } catch {
      setError("Update fallito");
    }
  }

  async function handleDelete(id: number) {
    try {
      await apiFetch(`/watchlist/${id}`, { method: "DELETE" });
      setItems((prev) => prev.filter((it) => it.id !== id));
    } catch {
      setError("Delete fallito");
    }
  }

  /* =======================
     RENDER
  ======================= */
  return (
    <div style={{ padding: 20 }}>
      {error && (
        <div style={{ marginBottom: 12 }}>
          <span style={{ color: "red" }}>{error}</span>{" "}
          <button onClick={() => setError(null)}>Chiudi</button>
        </div>
      )}
      {userId ? (
        <>
          <h2>Utente loggato (userId: {userId})</h2>
          <button onClick={handleLogout}>Logout</button>

          <h3>Nuovo elemento</h3>
          <input
            placeholder="Titolo"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <select
            value={type}
            onChange={(e) =>
              setType(e.target.value as "FILM" | "SERIE")
            }
          >
            <option value="FILM">Film</option>
            <option value="SERIE">Serie</option>
          </select>
          <input
            type="number"
            placeholder="Rating (1–5)"
            value={rating}
            onChange={(e) =>
              setRating(e.target.value === "" ? "" : Number(e.target.value))
            }
          />
          <input
            placeholder="Note"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
          <button onClick={handleCreate} disabled={!title}>
            Aggiungi
          </button>

          <h3>Watchlist</h3>
          <ul>
            {items.map((item) => (
              <WatchItemRow
                key={item.id}
                item={item}
                draft={drafts[item.id]}
                onStartEdit={() => startEdit(item)}
                onCancelEdit={() => cancelEdit(item.id)}
                onSaveEdit={() => saveEdit(item.id)}
                onDelete={() => handleDelete(item.id)}
                onDraftChange={(draft) =>
                  setDrafts((prev) => ({
                    ...prev,
                    [item.id]: draft,
                  }))
                }
              />
            ))}
          </ul>

        </>
      ) : (
        <>
          <h2>Login</h2>
          <input
            placeholder="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button onClick={handleLogin}>Login</button>
        </>
      )}
    </div>
  );
}

export default App;

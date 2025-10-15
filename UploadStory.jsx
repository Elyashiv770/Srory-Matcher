import { useState } from "react";
import { db } from "./firebase";
import {
  addDoc, collection, serverTimestamp, Timestamp, setLogLevel,
} from "firebase/firestore";

// turn on Firestore debug logs (dev only)
setLogLevel("debug");

export default function UploadStory({ user, onBack }) {
  const [text, setText] = useState("");
  const [place, setPlace] = useState("");
  const [date, setDate] = useState("");
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  async function submit(e) {
    e.preventDefault();
    setMsg(""); setSaving(true);

    try {
      if (!user?.uid) {
        throw new Error("No Firebase user. Sign in with Email/Password or Google (not the Debug button).");
      }

      // Validate date (avoid Invalid Date hanging surprises)
      let when = null;
      if (date) {
        const d = new Date(date);
        if (isNaN(d.getTime())) throw new Error("Invalid date value.");
        when = Timestamp.fromDate(d);
      }

      const payload = {
        userId: user.uid,
        userEmail: user.email || null,
        text,
        place,
        when,
        createdAt: serverTimestamp(),
      };

      console.log("[UploadStory] starting write", payload);

      // Fail fast if Firestore stalls
      const result = await Promise.race([
        addDoc(collection(db, "stories"), payload),
        new Promise((_, reject) =>
          setTimeout(() => reject(new Error("TIMEOUT: Firestore write took > 15s")), 15000)
        ),
      ]);

      console.log("[UploadStory] write OK, id:", result.id);
      setMsg("Story submitted! We’ll check for matches.");
      setText(""); setPlace(""); setDate("");
    } catch (e) {
      console.error("[UploadStory] write failed:", e);
      setMsg(
        "Error saving story: " +
          (e.code ? `${e.code} – ` : "") +
          (e.message || e)
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <div style={{ display: "grid", gap: 10, maxWidth: 600 }}>
      <h2>Upload a Story</h2>
      <div style={{ fontSize: 12, opacity: 0.9 }}>
        User: {user?.email || "not signed in"} (uid: {user?.uid || "—"})
      </div>

      <form onSubmit={submit} style={{ display: "grid", gap: 8 }}>
        <input
          placeholder="Where did it happen?"
          value={place}
          onChange={(e) => setPlace(e.target.value)}
          style={{ padding: 8 }}
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          style={{ padding: 8 }}
        />
        <textarea
          placeholder="Describe what happened..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={5}
          style={{ padding: 8 }}
        />

        <div style={{ display: "flex", gap: 8 }}>
          <button type="button" onClick={onBack} style={{ padding: 10 }}>
            Back
          </button>
          <button type="submit" disabled={saving} style={{ padding: 10 }}>
            {saving ? "Saving…" : "Submit Story"}
          </button>
        </div>
      </form>

      {msg && (
        <div style={{ background: "rgba(255,255,255,0.15)", padding: 8 }}>
          {msg}
        </div>
      )}
    </div>
  );
}

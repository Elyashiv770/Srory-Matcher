import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "./firebase";
import Login from "./Login";
import UploadStory from "./UploadStory";

export default function App() {
  const [user, setUser] = useState(null);
  const [view, setView] = useState("menu");
  const [status, setStatus] = useState("Booting…");
  const proj = import.meta.env.VITE_FIREBASE_PROJECT_ID;

  useEffect(() => {
    setStatus(`ENV project: ${proj || "MISSING"}`);
    if (!auth) return; // firebase not initialized -> still render UI
    const unsub = onAuthStateChanged(auth, (fbUser) => {
      console.log("[Auth] state:", fbUser?.uid, fbUser?.email);
      setUser(fbUser ? { uid: fbUser.uid, email: fbUser.email } : null);
    });
    return unsub;
  }, [proj]);

  async function handleLogout() {
    if (!auth) return;
    await signOut(auth);
    setView("menu");
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: 12,
        padding: 20,
        background: "linear-gradient(to bottom right, #3b82f6, #1e40af)",
        color: "white",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <h1>Story Matcher</h1>
      <div style={{ fontSize: 12, opacity: 0.85 }}>
        Status: {status} • {user ? "logged in" : "logged out"}
      </div>

      {!user ? (
        <>
          <p style={{ maxWidth: 600, textAlign: "center" }}>
            Share a story about a real-life encounter. If someone else describes the same moment,
            you’ll be matched to chat.
          </p>
          <Login />
          <button
            onClick={() => setUser({ uid: "debug", email: "debug@example.com" })}
            style={{ padding: 6, marginTop: 8, opacity: 0.8 }}
          >
            Debug: Force Login
          </button>
        </>
      ) : (
        <>
          {view === "menu" && (
            <div style={{ display: "grid", gap: 12, justifyItems: "center" }}>
              <p>Welcome, {user.email}</p>
              <button onClick={() => setView("upload")} style={{ padding: 10 }}>Upload a Story</button>
              <button onClick={() => setView("chat")} style={{ padding: 10 }}>Chat with Matches</button>
              <button onClick={handleLogout} style={{ padding: 10 }}>Log out</button>
            </div>
          )}

          {view === "upload" && (
            <UploadStory user={user} onBack={() => setView("menu")} />
          )}

          {view === "chat" && (
            <div style={{ display: "grid", gap: 12, maxWidth: 600, width: "100%" }}>
              <h2>Chat with Matches</h2>
              <div style={{ border: "1px solid #fff", padding: 10, minHeight: 180 }}>
                (Chat messages will go here…)
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <input placeholder="Type a message…" style={{ flex: 1, padding: 8 }} />
                <button style={{ padding: "8px 12px" }}>Send</button>
              </div>
              <button onClick={() => setView("menu")} style={{ padding: 8, width: 80 }}>Back</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

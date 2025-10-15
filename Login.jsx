import { useState } from "react";
import { auth, googleProvider } from "./firebase";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";

export default function Login() {
  const [mode, setMode] = useState("signin");
  const [email, setEmail] = useState("");
  const [pwd, setPwd] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  if (!auth) {
    return (
      <div style={{ background: "rgba(255,0,0,0.15)", padding: 10, borderRadius: 8 }}>
        Firebase not initialized. Check <code>.env.local</code> and restart <code>npm run dev</code>.
      </div>
    );
  }

  async function submit(e) {
    e.preventDefault();
    setErr(""); setLoading(true);
    try {
      if (mode === "signin") {
        await signInWithEmailAndPassword(auth, email, pwd);
      } else {
        await createUserWithEmailAndPassword(auth, email, pwd);
      }
    } catch (e) {
      console.error("Auth error:", e);
      setErr(e.message || "Authentication failed");
    } finally {
      setLoading(false);
    }
  }

  async function google() {
    setErr(""); setLoading(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (e) {
      console.error(e);
      setErr(e.message || "Google sign-in failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ display: "grid", gap: 10, minWidth: 300 }}>
      <form onSubmit={submit} style={{ display: "grid", gap: 8 }}>
        <input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" style={{ padding: 8 }} />
        <input type="password" required value={pwd} onChange={e=>setPwd(e.target.value)} placeholder="Password" style={{ padding: 8 }} />
        <button type="submit" disabled={loading} style={{ padding: 10 }}>
          {loading ? "Please wait…" : (mode === "signin" ? "Sign in" : "Sign up")}
        </button>
      </form>
      <button onClick={google} disabled={loading} style={{ padding: 10 }}>Continue with Google</button>
      <button onClick={()=>setMode(mode==="signin"?"signup":"signin")} style={{ padding: 6 }}>
        {mode==="signin" ? "Create an account" : "Have an account? Sign in"}
      </button>
      {err && <div style={{ color: "#ffd7d7" }}>{err}</div>}
    </div>
  );
}

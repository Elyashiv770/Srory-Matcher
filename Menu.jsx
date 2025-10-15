export default function Menu({ user, onChoose, onLogout }) {
    return (
      <div style={{ display: "grid", gap: 10, justifyItems: "center" }}>
        <div>Welcome, {user.email}</div>
        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={() => onChoose("upload")} style={{ padding: 10, cursor: "pointer" }}>
            Upload a Story
          </button>
          <button onClick={() => onChoose("chat")} style={{ padding: 10, cursor: "pointer" }}>
            Chat with Matches
          </button>
        </div>
        <button onClick={onLogout} style={{ padding: 8, cursor: "pointer" }}>
          Log out
        </button>
      </div>
    );
  }
  
import { NAME, ROLE, LEAD } from "./constants/site.js";

export default function App() {
  return (
    <main className="container section">
      <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.8125rem", color: "var(--muted)" }}>
        Step 1 check
      </p>
      <h1 style={{ fontSize: "clamp(3.6rem, 9vw, 9.5rem)", lineHeight: 0.9 }}>{NAME}</h1>
      <p style={{ fontSize: "1.25rem", fontWeight: 600, marginTop: 24 }}>{ROLE}</p>
      <p style={{ maxWidth: 640, color: "var(--muted-2)", marginTop: 12 }}>{LEAD}</p>
    </main>
  );
}
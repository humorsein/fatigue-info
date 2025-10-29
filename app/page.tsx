export default function Home() {
  return (
    <main style={{ padding: 24 }}>
      <h1 style={{ margin: 0, fontSize: 28 }}>Start</h1>
      <p style={{ color: "#475569" }}>Wähle eine Seite:</p>
      <ul>
        <li><a href="/fatigue">Fatigue</a></li>
        <li><a href="/frailty">Frailty</a></li>
      </ul>
    </main>
  );
}

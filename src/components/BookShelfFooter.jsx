const COLORS = ["#1f4e8c", "#c0392b", "#2f7d6b", "#8e5aa8", "#d98b2b", "#3b6fb5", "#7a2e3a", "#4a9a8a"];
const BOOKS = Array.from({ length: 34 }, (_, i) => ({
  color: COLORS[(i * 3) % COLORS.length],
  height: 34 + ((i * 7) % 26),
  width: 9 + ((i * 5) % 9),
}));

export default function BookShelfFooter() {
  return (
    <footer className="shelf-footer">
      <div className="shelf" aria-hidden="true">
        {BOOKS.map((b, i) => (
          <span key={i} style={{ background: b.color, height: b.height, width: b.width }} />
        ))}
      </div>
      <p>Book Club · Share. Discuss. Discover.</p>
    </footer>
  );
}

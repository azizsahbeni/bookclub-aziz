export default function PageBanner({ title, subtitle, badge }) {
  return (
    <header className="banner">
      <div className="banner-inner">
        <div>
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>
        <span className="banner-badge">{badge}</span>
      </div>
    </header>
  );
}

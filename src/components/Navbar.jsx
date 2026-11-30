import Icon from "./Icon";

const LECTEUR = [
  ["Livres", "book"],
  ["Mes favoris", "heart"],
  ["Événements", "calendar"],
  ["Groupes", "users"],
  ["Profil", "user"],
];
const ADMIN = [
  ["Livres à valider", "check"],
  ["Comptes", "users"],
  ["Événements", "calendar"],
];

export default function Navbar({ admin = false }) {
  const links = admin ? ADMIN : LECTEUR;
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <span className="logo">
          <Icon name="book" size={22} />
          <b>Book</b> <span>Club</span>
        </span>
        <ul className="nav-links">
          {links.map(([label, icon]) => (
            <li key={label}>
              <a href="#" className={label === "Événements" ? "active" : ""} onClick={(e) => e.preventDefault()}>
                <Icon name={icon} size={15} /> {label}
              </a>
            </li>
          ))}
        </ul>
        <span className="nav-user">{admin ? "Administrateur - Yassine" : "Bienvenue, Yassine"}</span>
        <button className="btn btn-outline btn-sm">Se déconnecter</button>
      </div>
    </nav>
  );
}

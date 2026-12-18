
import { Link, NavLink } from "react-router-dom";
import { Menu as MenuIcon, X } from "lucide-react";
import { useState } from "react";

function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "MENÚ", path: "/menu" },
    { name: "SEDES", path: "/sedes" },
    { name: "UBICACIÓN Y CONTACTO", path: "/contacto" },
  ];

  return (
    <header className="navbar">
      <Link to="/" className="brand" onClick={() => setOpen(false)}>
        <span className="brand-name">TO<span>·</span>RO</span>
        <span className="brand-subtitle">RESTAURANTE</span>
      </Link>

      <nav className={`nav-links ${open ? "active" : ""}`}>
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            onClick={() => setOpen(false)}
            className={({ isActive }) => isActive ? "nav-link active-link" : "nav-link"}
          >
            {link.name}
          </NavLink>
        ))}

        <Link
          to="/contacto"
          className="nav-reserve"
          onClick={() => setOpen(false)}
        >
          RESERVAR MESA
          <span>↗</span>
        </Link>
      </nav>

      <button
        className="mobile-toggle"
        onClick={() => setOpen(!open)}
        aria-label="Abrir menú"
      >
        {open ? <X /> : <MenuIcon />}
      </button>
    </header>
  );
}

export default Navbar;

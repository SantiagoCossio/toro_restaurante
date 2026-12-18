
import { Link } from "react-router-dom";
import { Instagram, ArrowUpRight } from "lucide-react";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div>
          <div className="brand">
            <span className="brand-name">TO<span>·</span>RO</span>
            <span className="brand-subtitle">RESTAURANTE</span>
          </div>

          <p style={{ marginTop: 25 }}>
            El fuego nos define. El sabor nos distingue.
            Una experiencia para compartir.
          </p>
        </div>

        <div>
          <h3>EXPLORA</h3>
          <p><Link to="/menu">Nuestro menú</Link></p>
          <p><Link to="/sedes">Nuestras sedes</Link></p>
          <p><Link to="/contacto">Contacto y reservas</Link></p>
        </div>

        <div>
          <h3>ENCUÉNTRANOS</h3>
          <p>Laureles · Medellín, Colombia</p>
          <p>
            <a
              href="https://www.instagram.com/toro_restaurante/"
              target="_blank"
              rel="noreferrer"
            >
              Instagram <Instagram size={14} />
              <ArrowUpRight size={13} />
            </a>
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 TORO RESTAURANTE. TODOS LOS DERECHOS RESERVADOS.</span>
        <span>HECHO CON PASIÓN POR EL FUEGO.</span>
      </div>
    </footer>
  );
}

export default Footer;

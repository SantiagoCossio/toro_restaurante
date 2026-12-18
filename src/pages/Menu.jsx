
import { Link } from "react-router-dom";

export default function Menu() {
  return (
    <section className="inner-page">
      <span className="eyebrow">EL SABOR DE TORO</span>
      <h1>NUESTRO <em>MENÚ.</em></h1>
      <p>Descubre nuestros cortes, hamburguesas y especialidades.</p>
      <Link to="/" className="btn-primary">VOLVER AL INICIO</Link>
    </section>
  );
}

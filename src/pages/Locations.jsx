
import { Link } from "react-router-dom";

export default function Locations() {
  return (
    <section className="inner-page">
      <span className="eyebrow">ENCUENTRA TU TORO</span>
      <h1>NUESTRAS <em>SEDES.</em></h1>
      <p>Conoce nuestros espacios y vive la experiencia Toro.</p>
      <Link to="/" className="btn-primary">VOLVER AL INICIO</Link>
    </section>
  );
}

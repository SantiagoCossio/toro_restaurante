
import { Link } from "react-router-dom";

export default function Contact() {
  return (
    <section className="inner-page">
      <span className="eyebrow">ESTAMOS PARA ATENDERTE</span>
      <h1>RESERVA TU <em>MESA.</em></h1>
      <p>Contáctanos y prepárate para disfrutar de Toro.</p>
      <Link to="/" className="btn-primary">VOLVER AL INICIO</Link>
    </section>
  );
}

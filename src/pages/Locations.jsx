
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Flame,
  Utensils,
  Award,
  MapPin
} from "lucide-react";
import { Link } from "react-router-dom";

function Locations() {
  return (
    <>
      {/* HERO */}
      <section className="locations-hero">
        <div className="locations-hero-overlay" />

        <div className="locations-hero-content">
          <motion.span
            className="eyebrow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span /> CONOCE NUESTRA SEDE
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            HAY LUGARES
            <br />
            QUE SE VISITAN.
            <br />
            <em>OTROS SE VIVEN.</em>
          </motion.h1>

          <p>
            Descubre un espacio donde la buena mesa,
            el fuego y los mejores momentos se encuentran.
          </p>

          <div className="hero-actions">
            <a
              href="https://www.google.com/maps/search/?api=1&query=Toro+Restaurante+Laureles+Medellin"
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
            >
              CÓMO LLEGAR <ArrowUpRight size={18} />
            </a>

            <a href="#locations-gallery" className="btn-outline">
              EXPLORAR NUESTRA SEDE
            </a>
          </div>
        </div>
      </section>

      {/* INTRODUCCIÓN */}
      <section className="locations-intro section-padding">
        <div className="intro-label">NUESTRA SEDE</div>

        <div className="intro-content">
          <div>
            <span className="eyebrow dark">
              MUCHO MÁS QUE UN RESTAURANTE
            </span>

            <h2>
              UN LUGAR PARA
              <br />
              <span>DISFRUTAR DEL FUEGO.</span>
            </h2>
          </div>

          <div className="intro-description">
            <p>
              En TORO cada detalle forma parte de una experiencia.
              Un espacio para compartir, disfrutar de la gastronomía
              y crear momentos que merecen repetirse.
            </p>

            <a href="#locations-gallery" className="text-link">
              DESCUBRE NUESTRA SEDE <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>

      {/* GALERÍA */}
      <section
        className="locations-gallery section-padding"
        id="locations-gallery"
      >
        <div className="section-heading">
          <div>
            <span className="eyebrow">RECORRE NUESTROS ESPACIOS</span>
            <h2>
              CADA RINCÓN
              <br />
              <em>TIENE SU ENCANTO.</em>
            </h2>
          </div>
        </div>

        <div className="locations-gallery-grid">
          <article className="locations-card">
            <img
              src="/images/locations/fachada.jpg"
              alt="Fachada de TORO Restaurante"
            />
            <div className="locations-card-info">
              <span>BIENVENIDOS A TORO</span>
              <h3>NUESTRA SEDE</h3>
            </div>
          </article>

          <article className="locations-card">
            <img
              src="/images/locations/interior.jpg"
              alt="Interior de TORO Restaurante"
            />
            <div className="locations-card-info">
              <span>NUESTRO AMBIENTE</span>
              <h3>UN ESPACIO PARA COMPARTIR</h3>
            </div>
          </article>

          <article className="locations-card">
            <img
              src="/images/locations/parrilla.jpg"
              alt="Gastronomía de TORO"
            />
            <div className="locations-card-info">
              <span>EL SABOR NOS DEFINE</span>
              <h3>EL ARTE DE LA PARRILLA</h3>
            </div>
          </article>
        </div>
      </section>

      {/* EXPERIENCIA */}
      <section className="locations-experience">
        <div className="locations-experience-image" />

        <div className="locations-experience-content">
          <span className="eyebrow">LA EXPERIENCIA TORO</span>

          <h2>
            NO SOLO
            <br />
            VENIMOS A
            <br />
            <em>COMER BIEN.</em>
          </h2>

          <p>
            Venimos a compartir, celebrar y disfrutar.
            Porque los mejores momentos siempre tienen
            una buena mesa de por medio.
          </p>

          <Link to="/menu" className="btn-primary">
            EXPLORAR MENÚ <ArrowUpRight />
          </Link>
        </div>
      </section>

      {/* VALORES */}
      <section className="locations-values section-padding">
        <div className="value-item">
          <Flame />
          <h3>FUEGO REAL</h3>
          <p>El carácter de una buena parrilla.</p>
        </div>

        <div className="value-item">
          <Utensils />
          <h3>BUENOS CORTES</h3>
          <p>La calidad es nuestra prioridad.</p>
        </div>

        <div className="value-item">
          <Award />
          <h3>EXPERIENCIA</h3>
          <p>Momentos que merecen repetirse.</p>
        </div>

        <div className="value-item">
          <MapPin />
          <h3>LAURELES</h3>
          <p>Estamos en Medellín.</p>
        </div>
      </section>

      {/* UBICACIÓN */}
      <section className="locations-contact section-padding">
        <div className="section-heading">
          <div>
            <span className="eyebrow dark">ENCUÉNTRANOS</span>
            <h2>
              TU PRÓXIMO
              <br />
              <em>DESTINO ESTÁ AQUÍ.</em>
            </h2>
          </div>
        </div>

        <div className="locations-contact-grid">
          <div className="locations-contact-details">
            <MapPin />

            <h3>TORO RESTAURANTE</h3>

            <p>
              Carrera 80 #32EE-04
              <br />
              Laureles, Medellín, Colombia.
            </p>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Toro+Restaurante+Laureles+Medellin"
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
            >
              CÓMO LLEGAR <ArrowUpRight />
            </a>
          </div>

          <div className="locations-map">
            <iframe
              title="Ubicación de TORO Restaurante"
              src="https://maps.google.com/maps?q=Toro%20Restaurante%20Laureles%20Medellin&z=16&output=embed"
              loading="lazy"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="locations-final">
        <div className="locations-final-content">
          <span className="eyebrow">TE ESPERAMOS EN TORO</span>

          <h2>
            EL PRÓXIMO
            <br />
            <em>GRAN MOMENTO</em>
            <br />
            COMIENZA AQUÍ.
          </h2>

          <Link to="/contacto" className="btn-primary">
            CONTÁCTANOS <ArrowUpRight />
          </Link>
        </div>
      </section>
    </>
  );
}

export default Locations;

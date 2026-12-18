
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Flame,
  Utensils,
  Award,
  MapPin
} from "lucide-react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-overlay" />

        <div className="hero-content">
          <motion.span
            className="eyebrow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span /> LA EXPERIENCIA DEL FUEGO
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            EL FUEGO NOS
            <br />
            DEFINE<span>.</span>
            <br />
            <em>EL SABOR NOS DISTINGUE.</em>
          </motion.h1>

          <p>
            Cortes seleccionados, fuego real y una experiencia
            gastronómica que merece repetirse.
          </p>

          <div className="hero-actions">
            <Link to="/menu" className="btn-primary">
              EXPLORAR MENÚ <ArrowUpRight size={18} />
            </Link>

            <Link to="/sedes" className="btn-outline">
              CONOCE NUESTRAS SEDES
            </Link>
          </div>
        </div>

        <div className="hero-bottom">
          <span>LAURELES · MEDELLÍN</span>
          <span>BUENA CARNE. BUEN FUEGO.</span>
        </div>

        <div className="hero-scroll">SCROLL PARA DESCUBRIR ↓</div>
      </section>

      {/* INTRODUCCIÓN */}
      <section className="intro section-padding">
        <div className="intro-label">01 / NUESTRA ESENCIA</div>

        <div className="intro-content">
          <div>
            <span className="eyebrow dark">MÁS QUE UN RESTAURANTE</span>
            <h2>
              EL ARTE DE
              <br />
              <span>DOMINAR EL FUEGO.</span>
            </h2>
          </div>

          <div className="intro-description">
            <p>
              En Toro creemos que una buena experiencia comienza
              con ingredientes de calidad, continúa con el fuego
              y termina alrededor de una buena mesa.
            </p>

            <Link to="/contacto" className="text-link">
              CONOCE TORO <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* ESPECIALIDADES */}
      <section className="specialties section-padding">
        <div className="section-heading">
          <div>
            <span className="eyebrow">02 / NUESTRA SELECCIÓN</span>
            <h2>LOS PROTAGONISTAS<br /><em>DE LA PARRILLA.</em></h2>
          </div>

          <Link to="/menu" className="text-link light">
            VER TODO EL MENÚ <ArrowUpRight />
          </Link>
        </div>

        <div className="food-grid">
          <article className="food-card food-large">
            <img
              src="https://images.unsplash.com/photo-1558030006-450675393462?w=1200"
              alt="Corte de carne a la parrilla"
            />
            <div className="food-info">
              <span>01 / EL FAVORITO</span>
              <h3>STEAKHOUSE</h3>
              <p>El sabor auténtico de la parrilla.</p>
            </div>
          </article>

          <article className="food-card">
            <img
              src="https://images.unsplash.com/photo-1544025162-d76694265947?w=900"
              alt="Carne asada"
            />
            <div className="food-info">
              <span>02 / PARA DISFRUTAR</span>
              <h3>CORTES PREMIUM</h3>
              <p>Calidad en cada bocado.</p>
            </div>
          </article>

          <article className="food-card">
            <img
              src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900"
              alt="Hamburguesa"
            />
            <div className="food-info">
              <span>03 / UN CLÁSICO</span>
              <h3>HAMBURGUESAS</h3>
              <p>Una experiencia a otro nivel.</p>
            </div>
          </article>
        </div>
      </section>

      {/* EXPERIENCIA */}
      <section className="experience">
        <div className="experience-image" />

        <div className="experience-content">
          <span className="eyebrow">03 / LA EXPERIENCIA TORO</span>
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

          <Link to="/sedes" className="btn-primary">
            ENCUENTRA TU TORO <ArrowUpRight />
          </Link>
        </div>
      </section>

      {/* VALORES */}
      <section className="values section-padding">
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
          <h3>MEDELLÍN</h3>
          <p>Una experiencia para compartir.</p>
        </div>
      </section>

      {/* RESERVAS */}
      <section className="reservation">
        <div>
          <span className="eyebrow">TU MESA TE ESPERA</span>
          <h2>EL PRÓXIMO<br /><em>GRAN MOMENTO</em><br />COMIENZA AQUÍ.</h2>
        </div>

        <Link to="/contacto" className="btn-primary">
          RESERVAR AHORA <ArrowUpRight />
        </Link>
      </section>
    </>
  );
}

export default Home;

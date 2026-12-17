import { Link } from 'react-router-dom';
import { IconScissors, IconComb, IconSparkle, IconClock, IconArrow, IconCalendar, IconUser } from '../components/Icons';
import ServiceCard from '../components/ServiceCard';
import { menCuts, womenCuts } from '../data/catalog';

const featured = [menCuts[0], womenCuts[0], menCuts[2], womenCuts[3]];

export default function Home() {
  return (
    <div className="home">
      {/* HERO */}
      <section className="hero">
        <div className="hero-bg" aria-hidden="true">
          <img src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=1600&h=1000&fit=crop&auto=format&q=70" alt="" />
          <div className="hero-overlay" />
        </div>
        <div className="container hero-content">
          <p className="eyebrow hero-eyebrow"><span className="eyebrow-line" />Peluquería profesional</p>
          <h1 className="hero-title">
            Tu estilo,<br /><span className="hero-accent">nuestra obra.</span>
          </h1>
          <p className="hero-lead">
            En Estudio Aura combinamos técnica, creatividad y productos de primera calidad
            para realzar lo mejor de vos. Un espacio pensado para que cada visita sea una experiencia.
          </p>
          <div className="hero-actions">
            <Link to="/turnos" className="btn btn-primary"><IconCalendar size={18} /> Reservar turno</Link>
            <Link to="/catalogo" className="btn btn-ghost-light">Ver catálogo <IconArrow size={18} /></Link>
          </div>
          <div className="hero-stats">
            <div className="stat"><span className="stat-num">+8</span><span className="stat-label">Años de experiencia</span></div>
            <div className="stat"><span className="stat-num">+2k</span><span className="stat-label">Clientes felices</span></div>
            <div className="stat"><span className="stat-num">100%</span><span className="stat-label">Dedicación</span></div>
          </div>
        </div>
      </section>

      {/* ABOUT / DEFINICION */}
      <section className="section about">
        <div className="container about-grid">
          <div className="about-media">
            <div className="about-photo about-photo-main">
              <img src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&h=1000&fit=crop&auto=format&q=75" alt="Estilista trabajando en el salón" loading="lazy" />
            </div>
            <div className="about-photo about-photo-inset">
              <img src="https://images.unsplash.com/photo-1634449571010-02389ed0f9b0?w=600&h=750&fit=crop&auto=format&q=75" alt="Herramientas de peluquería profesional" loading="lazy" />
            </div>
            <div className="about-badge">
              <span className="about-badge-top">Desde</span>
              <span className="about-badge-num">2018</span>
            </div>
          </div>
          <div className="about-content">
            <p className="eyebrow"><span className="eyebrow-line" />Nuestra esencia</p>
            <h2 className="section-title">Más que una peluquería,<br /><span className="text-accent">un estudio de estilo.</span></h2>
            <p className="lead">
              Una <strong>peluquería profesional</strong> es mucho más que un lugar donde cortarse el cabello:
              es un espacio de cuidado personal, asesoramiento y transformación. En Estudio Aura entendemos
              que cada cabello cuenta una historia y que un buen corte puede cambiar la forma en que te ves y te sentís.
            </p>
            <p className="body-text">
              Nuestro equipo de estilistas combina formación técnica con una mirada artística para crear
              looks personalizados. Trabajamos con productos de alta calidad, respetando la salud de tu cabello
              y el medio ambiente, porque creemos que la belleza real empieza por el cuidado.
            </p>
            <div className="about-signature">
              <div className="signature-mark"><IconScissors size={28} /></div>
              <div>
                <p className="signature-name">Estudio Aura</p>
                <p className="signature-sub">Arte &amp; cuidado capilar</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES / CATEGORIES */}
      <section className="section section-tint">
        <div className="container">
          <div className="section-heading section-heading-center">
            <p className="eyebrow eyebrow-center"><span className="eyebrow-line" />Lo que hacemos<span className="eyebrow-line" /></p>
            <h2 className="section-title">Servicios pensados para vos</h2>
            <p className="section-lead">Elegí tu camino: cortes a medida, productos premium y un turnero fácil para que tu próxima visita te esté esperando.</p>
          </div>
          <div className="services-grid">
            <Link to="/hombres" className="service-tile">
              <div className="service-tile-icon"><IconUser size={28} /></div>
              <h3>Cortes de Hombre</h3>
              <p>Fades, clásicos y tendencias modernas con precisión y actitud.</p>
              <span className="tile-link">Explorar <IconArrow size={16} /></span>
            </Link>
            <Link to="/mujeres" className="service-tile">
              <div className="service-tile-icon"><IconSparkle size={28} /></div>
              <h3>Cortes de Mujer</h3>
              <p>Desde bobs icónicos hasta capas suaves que realzan tu estilo.</p>
              <span className="tile-link">Explorar <IconArrow size={16} /></span>
            </Link>
            <Link to="/productos" className="service-tile">
              <div className="service-tile-icon"><IconComb size={28} /></div>
              <h3>Productos &amp; Cuidado</h3>
              <p>Shampoos, cremas y tratamientos profesionales para tu rutina.</p>
              <span className="tile-link">Ver tienda <IconArrow size={16} /></span>
            </Link>
            <Link to="/turnos" className="service-tile">
              <div className="service-tile-icon"><IconClock size={28} /></div>
              <h3>Reserva tu Turno</h3>
              <p>Elegí día y horario disponible en segundos, sin llamadas.</p>
              <span className="tile-link">Agendar <IconArrow size={16} /></span>
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURED */}
      <section className="section">
        <div className="container">
          <div className="section-heading-row">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" />Selección del estudio</p>
              <h2 className="section-title">Nuestros favoritos</h2>
            </div>
            <Link to="/catalogo" className="btn btn-outline">Ver todo el catálogo</Link>
          </div>
          <div className="cards-grid">
            {featured.map((item) => (
              <ServiceCard key={item.id} item={{ ...item, kind: 'Corte' }} />
            ))}
          </div>
        </div>
      </section>

      {/* PROMO BANNER */}
      <section className="banner">
        <div className="banner-bg" aria-hidden="true">
          <img src="https://images.unsplash.com/photo-1634449571010-02389ed0f9b0?w=1600&h=900&fit=crop&auto=format&q=70" alt="" loading="lazy" />
          <div className="banner-overlay" />
        </div>
        <div className="container banner-content">
          <p className="eyebrow hero-eyebrow"><span className="eyebrow-line" />Cuidado profesional</p>
          <h2 className="banner-title">Productos que tu cabello<br />va a agradecer.</h2>
          <p className="banner-lead">Llevate a casa la misma calidad que usamos en el salón. Shampoos, máscaras y aceites seleccionados por nuestros estilistas.</p>
          <Link to="/productos" className="btn btn-primary">Ver productos <IconArrow size={18} /></Link>
        </div>
      </section>

      {/* VALUES */}
      <section className="section">
        <div className="container">
          <div className="section-heading section-heading-center">
            <p className="eyebrow eyebrow-center"><span className="eyebrow-line" />Por qué elegirnos<span className="eyebrow-line" /></p>
            <h2 className="section-title">El detalle hace la diferencia</h2>
          </div>
          <div className="values-grid">
            <div className="value-item">
              <div className="value-icon"><IconScissors size={26} /></div>
              <h3>Técnica &amp; arte</h3>
              <p>Estilistas en constante formación para ofrecerte lo último en tendencias y técnicas.</p>
            </div>
            <div className="value-item">
              <div className="value-icon"><IconSparkle size={26} /></div>
              <h3>Productos premium</h3>
              <p>Trabajamos con fórmulas profesionales que cuidan la salud y el brillo de tu cabello.</p>
            </div>
            <div className="value-item">
              <div className="value-icon"><IconUser size={26} /></div>
              <h3>Atención personalizada</h3>
              <p>Escuchamos lo que buscás y te asesoramos para encontrar el look que mejor te representa.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container cta-inner">
          <div>
            <p className="eyebrow"><span className="eyebrow-line" />Tu próximo look te espera</p>
            <h2 className="section-title">¿Listo para un cambio?</h2>
            <p className="section-lead">Reservá tu turno online y dejanos el resto a nosotros.</p>
          </div>
          <Link to="/turnos" className="btn btn-primary btn-lg"><IconCalendar size={18} /> Reservar mi turno</Link>
        </div>
      </section>
    </div>
  );
}

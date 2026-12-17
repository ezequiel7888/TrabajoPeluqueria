import ServiceCard from '../components/ServiceCard';
import { menCuts } from '../data/catalog';
import { IconScissors } from '../components/Icons';

export default function Men() {
  return (
    <div className="page">
      <section className="page-hero">
        <div className="page-hero-bg" aria-hidden="true">
          <img src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=1600&h=900&fit=crop&auto=format&q=70" alt="" />
          <div className="page-hero-overlay" />
        </div>
        <div className="container page-hero-content">
          <p className="eyebrow hero-eyebrow"><span className="eyebrow-line" />Colección masculina</p>
          <h1 className="page-hero-title">Cortes de <span className="hero-accent">Hombre</span></h1>
          <p className="page-hero-lead">Precisión, carácter y estilo. Descubrí cortes pensados para resaltar tu personalidad, desde lo clásico hasta lo más actual.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading-row">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" />Nuestros servicios</p>
              <h2 className="section-title">Elegí tu próximo corte</h2>
            </div>
            <div className="section-note"><IconScissors size={18} /><span>Incluye asesoramiento personalizado</span></div>
          </div>
          <div className="cards-grid">
            {menCuts.map((item) => (
              <ServiceCard key={item.id} item={{ ...item, kind: 'Corte hombre' }} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container split-note">
          <div className="split-note-media">
            <img src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=900&h=700&fit=crop&crop=faces,top&auto=format&q=75" alt="Detalle de corte masculino" loading="lazy" />
          </div>
          <div className="split-note-content">
            <p className="eyebrow"><span className="eyebrow-line" />La experiencia Aura</p>
            <h2 className="section-title">Un buen corte habla por vos.</h2>
            <p className="body-text">Cada servicio comienza con una consulta para entender tu estilo de vida, el tipo de cabello y el look que buscás. No se trata solo de cortar: se trata de diseñar una imagen que te represente.</p>
            <ul className="check-list">
              <li><span className="check-dot" />Asesoramiento según tu rostro y tipo de cabello</li>
              <li><span className="check-dot" />Técnicas de degradado y textura de última tendencia</li>
              <li><span className="check-dot" />Terminación con productos profesionales</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}

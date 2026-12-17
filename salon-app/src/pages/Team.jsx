import { IconSparkle } from '../components/Icons';

export default function Team() {
  return (
    <div className="page">
      <section className="page-hero page-hero-soft">
        <div className="page-hero-bg" aria-hidden="true">
          <img src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=1600&h=900&fit=crop&auto=format&q=70" alt="" />
          <div className="page-hero-overlay" />
        </div>
        <div className="container page-hero-content">
          <p className="eyebrow hero-eyebrow"><span className="eyebrow-line" />Próximamente</p>
          <h1 className="page-hero-title">Nuestro Equipo</h1>
          <p className="page-hero-lead">Conocé a los profesionales detrás de cada corte y cada transformación.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="placeholder-page">
            <div className="placeholder-icon"><IconSparkle size={32} /></div>
            <h2 className="section-title">Página en construcción</h2>
            <p className="section-lead">Esta sección está reservada para presentar al equipo, sus especialidades y su experiencia. Lista para que tu compañero la complete.</p>
            <div className="placeholder-slots">
              <div className="placeholder-slot"></div>
              <div className="placeholder-slot"></div>
              <div className="placeholder-slot"></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

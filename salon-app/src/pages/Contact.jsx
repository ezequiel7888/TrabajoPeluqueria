import { IconSparkle } from '../components/Icons';

export default function Contact() {
  return (
    <div className="page">
      <section className="page-hero page-hero-soft">
        <div className="page-hero-bg" aria-hidden="true">
          <img src="https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?w=1600&h=900&fit=crop&auto=format&q=70" alt="" />
          <div className="page-hero-overlay" />
        </div>
        <div className="container page-hero-content">
          <p className="eyebrow hero-eyebrow"><span className="eyebrow-line" />Próximamente</p>
          <h1 className="page-hero-title">Contacto</h1>
          <p className="page-hero-lead">Un espacio para consultas, ubicación del salón y mensajes directos.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="placeholder-page">
            <div className="placeholder-icon"><IconSparkle size={32} /></div>
            <h2 className="section-title">Página en construcción</h2>
            <p className="section-lead">Esta sección está lista para agregar un formulario de contacto, mapa, redes y datos del estudio. Tu compañero puede desarrollarla aquí.</p>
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

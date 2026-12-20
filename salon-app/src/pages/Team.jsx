import { Link } from 'react-router-dom';
import { IconArrow } from '../components/Icons';

export default function Team() {
  return (
    <div className="page">
      <section className="page-hero page-hero-soft">
        <div className="page-hero-bg" aria-hidden="true"><img src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=1600&h=900&fit=crop&auto=format&q=70" alt="" /><div className="page-hero-overlay" /></div>
        <div className="container page-hero-content">
          <p className="eyebrow hero-eyebrow"><span className="eyebrow-line" />Estudio Aura</p>
          <h1 className="page-hero-title">Nuestro <span className="hero-accent">equipo</span></h1>
          <p className="page-hero-lead">Estamos preparando esta sección para presentar a las personas que hacen cada visita especial.</p>
        </div>
      </section>
      <section className="section">
        <div className="container team-empty">
          <p className="eyebrow"><span className="eyebrow-line" />Muy pronto</p>
          <h2 className="section-title">Una presentación con nombre propio</h2>
          <p className="section-lead">Pronto vas a poder conocer a quienes están detrás de cada corte, su especialidad y su recorrido. Mientras tanto, podés explorar los estilos o reservar tu visita.</p>
          <div className="team-empty-actions"><Link to="/catalogo" className="btn btn-secondary">Explorar cortes</Link><Link to="/turnos" className="btn btn-primary">Reservar turno <IconArrow size={18} /></Link></div>
        </div>
      </section>
    </div>
  );
}

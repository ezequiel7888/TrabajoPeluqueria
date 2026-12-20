import { useState } from 'react';
import { Link } from 'react-router-dom';
import { catalogItems } from '../data/catalog';
import { IconArrow } from '../components/Icons';

const filters = ['Todos', 'Hombres', 'Mujeres', 'Corto', 'Medio', 'Medio y largo', 'Largo', 'Texturizado', 'Voluminoso', 'Rizado'];

export default function Gallery() {
  const [filter, setFilter] = useState('Todos');
  const shown = filter === 'Todos' ? catalogItems : catalogItems.filter((item) => item.gender === filter || item.style === filter);
  return (
    <div className="page">
      <section className="page-hero page-hero-soft">
        <div className="page-hero-bg" aria-hidden="true"><img src="https://images.unsplash.com/photo-1562322140-8baeececf3df?w=1600&h=900&fit=crop&auto=format&q=70" alt="" /><div className="page-hero-overlay" /></div>
        <div className="container page-hero-content">
          <p className="eyebrow hero-eyebrow"><span className="eyebrow-line" />Inspiración Aura</p>
          <h1 className="page-hero-title">Encontrá tu próximo <span className="hero-accent">corte</span></h1>
          <p className="page-hero-lead">Fotos de referencia para explorar largos, formas y texturas. Elegí un estilo y lo adaptamos a tu cabello.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-heading-row"><div><p className="eyebrow"><span className="eyebrow-line" />Catálogo visual</p><h2 className="section-title">Cortes y estilos</h2><p className="section-lead">Filtrá por tipo de corte para encontrar referencias más rápido.</p></div></div>
          <div className="gallery-filters" role="group" aria-label="Filtrar cortes">
            {filters.map((item) => <button key={item} type="button" className={`filter-chip ${filter === item ? 'active' : ''}`} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}
          </div>
          <p className="results-count">{shown.length} {shown.length === 1 ? 'estilo' : 'estilos'}</p>
          <div className="gallery-grid">
            {shown.map((item) => <article className="gallery-card" key={item.id}>
              <div className="gallery-media"><img src={item.image} alt={`Referencia de ${item.name}`} loading="lazy" /><span className="gallery-tag">{item.gender} · {item.style}</span></div>
              <div className="gallery-caption"><div><h3>{item.name}</h3><p>{item.description}</p></div></div>
            </article>)}
          </div>
          <div className="gallery-cta"><p>¿Encontraste un estilo para probar?</p><Link to="/turnos" className="btn btn-primary">Reservá tu turno <IconArrow size={18} /></Link></div>
        </div>
      </section>
    </div>
  );
}

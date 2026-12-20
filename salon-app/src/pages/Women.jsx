import ServiceCard from '../components/ServiceCard';
import { useState } from 'react';
import { womenCuts } from '../data/catalog';
import { useNavigate } from 'react-router-dom';
import { IconCalendar, IconSparkle } from '../components/Icons';

const filters = ['Todos', 'Corto', 'Medio', 'Largo', 'Texturizado', 'Voluminoso', 'Rizado'];

export default function Women() {
  const navigate = useNavigate();
  const [active, setActive] = useState('Todos');
  const [query, setQuery] = useState('');
  const term = query.trim().toLocaleLowerCase('es');
  const visibleCuts = womenCuts.filter((item) => (active === 'Todos' || item.style === active)
    && (!term || `${item.name} ${item.description} ${item.style}`.toLocaleLowerCase('es').includes(term)));
  return (
    <div className="page">
      <section className="page-hero">
        <div className="page-hero-bg" aria-hidden="true">
          <img src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1600&h=900&fit=crop&auto=format&q=70" alt="" />
          <div className="page-hero-overlay" />
        </div>
        <div className="container page-hero-content">
          <p className="eyebrow hero-eyebrow"><span className="eyebrow-line" />Colección femenina</p>
          <h1 className="page-hero-title">Cortes de <span className="hero-accent">Mujer</span></h1>
          <p className="page-hero-lead">Elegancia, movimiento y personalidad. Cortes diseñados para acompañar tu esencia y realzar tu belleza natural.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading-row">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" />Nuestros servicios</p>
              <h2 className="section-title">Encontrá tu estilo</h2>
            </div>
            <div className="section-note"><IconSparkle size={18} /><span>Incluye lavado y brushing</span></div>
          </div>
          <div className="cut-toolbar">
            <div className="cut-filters" role="group" aria-label="Filtrar cortes de mujer">
              {filters.map((filter) => <button key={filter} type="button" className={`filter-pill ${active === filter ? 'active' : ''}`} aria-pressed={active === filter} onClick={() => setActive(filter)}>{filter}</button>)}
            </div>
            <input className="input search-input cut-search" type="search" placeholder="Buscar un corte..." value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Buscar cortes de mujer" />
          </div>
          <p className="results-count">{visibleCuts.length} {visibleCuts.length === 1 ? 'corte' : 'cortes'}</p>
          <div className="cards-grid">
            {visibleCuts.map((item) => (
              <ServiceCard key={item.id} item={{ ...item, kind: `Corte mujer · ${item.style}` }} onAction={() => navigate(`/turnos?service=${encodeURIComponent(item.id)}`)} actionLabel="Reservar este corte" actionIcon={<IconCalendar size={16} />} />
            ))}
          </div>
          {visibleCuts.length === 0 && <div className="empty-state"><p className="empty-title">No encontramos ese corte</p><p className="empty-text">Probá con otro nombre o estilo.</p></div>}
        </div>
      </section>

      <section className="section section-tint">
        <div className="container split-note split-note-reverse">
          <div className="split-note-media">
            <img src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=900&h=700&fit=crop&crop=faces,top&auto=format&q=75" alt="Estilista trabajando cabello femenino" loading="lazy" />
          </div>
          <div className="split-note-content">
            <p className="eyebrow"><span className="eyebrow-line" />Cuidado real</p>
            <h2 className="section-title">Tu cabello, en las mejores manos.</h2>
            <p className="body-text">Trabajamos con una mirada integral: analizamos la textura, el caída natural y tus hábitos para proponerte un corte que te favorezca y sea fácil de llevar en tu día a día.</p>
            <ul className="check-list">
              <li><span className="check-dot" />Diagnóstico capilar personalizado</li>
              <li><span className="check-dot" />Técnicas de corte en seco y húmedo</li>
              <li><span className="check-dot" />Productos nutritivos para proteger tu fibra</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}

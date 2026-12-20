import ServiceCard from '../components/ServiceCard';
import { useState } from 'react';
import { menCuts } from '../data/catalog';
import { useNavigate } from 'react-router-dom';
import { IconCalendar, IconScissors } from '../components/Icons';

const filters = ['Todos', 'Corto', 'Texturizado', 'Voluminoso', 'Rizado', 'Medio y largo'];

export default function Men() {
  const navigate = useNavigate();
  const [active, setActive] = useState('Todos');
  const [query, setQuery] = useState('');
  const term = query.trim().toLocaleLowerCase('es');
  const visibleCuts = menCuts.filter((item) => (active === 'Todos' || item.style === active)
    && (!term || `${item.name} ${item.description} ${item.style}`.toLocaleLowerCase('es').includes(term)));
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
          <div className="cut-toolbar">
            <div className="cut-filters" role="group" aria-label="Filtrar cortes de hombre">
              {filters.map((filter) => <button key={filter} type="button" className={`filter-pill ${active === filter ? 'active' : ''}`} aria-pressed={active === filter} onClick={() => setActive(filter)}>{filter}</button>)}
            </div>
            <input className="input search-input cut-search" type="search" placeholder="Buscar un corte..." value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Buscar cortes de hombre" />
          </div>
          <p className="results-count">{visibleCuts.length} {visibleCuts.length === 1 ? 'corte' : 'cortes'}</p>
          <div className="cards-grid">
            {visibleCuts.map((item) => (
              <ServiceCard key={item.id} item={{ ...item, kind: `Corte hombre · ${item.style}` }} onAction={() => navigate(`/turnos?service=${encodeURIComponent(item.id)}`)} actionLabel="Reservar este corte" actionIcon={<IconCalendar size={16} />} />
            ))}
          </div>
          {visibleCuts.length === 0 && <div className="empty-state"><p className="empty-title">No encontramos ese corte</p><p className="empty-text">Probá con otro nombre o estilo.</p></div>}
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

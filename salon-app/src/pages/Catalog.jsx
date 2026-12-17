import { useMemo, useState } from 'react';
import ServiceCard from '../components/ServiceCard';
import { catalogItems } from '../data/catalog';

const filters = ['Todos', 'Hombres', 'Mujeres'];

export default function Catalog() {
  const [active, setActive] = useState('Todos');
  const [query, setQuery] = useState('');

  const items = useMemo(() => {
    return catalogItems.filter((item) => {
      const matchFilter = active === 'Todos' || item.gender === active;
      const q = query.trim().toLowerCase();
      const matchQuery = !q || item.name.toLowerCase().includes(q) || item.description.toLowerCase().includes(q);
      return matchFilter && matchQuery;
    });
  }, [active, query]);

  return (
    <div className="page">
      <section className="page-hero page-hero-soft">
        <div className="page-hero-bg" aria-hidden="true">
          <img src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1600&h=900&fit=crop&auto=format&q=70" alt="" />
          <div className="page-hero-overlay" />
        </div>
        <div className="container page-hero-content">
          <p className="eyebrow hero-eyebrow"><span className="eyebrow-line" />Explorá nuestro trabajo</p>
          <h1 className="page-hero-title">Catálogo de <span className="hero-accent">Cortes</span></h1>
          <p className="page-hero-lead">Todos nuestros estilos en un solo lugar. Filtrá por categoría y encontrá el look que va con vos.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="catalog-toolbar">
            <div className="filters">
              {filters.map((f) => (
                <button key={f} className={`filter-pill ${active === f ? 'active' : ''}`} onClick={() => setActive(f)}>
                  {f}
                </button>
              ))}
            </div>
            <div className="search-wrap">
              <input
                className="input search-input"
                type="search"
                placeholder="Buscar un corte..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Buscar corte"
              />
            </div>
          </div>

          <p className="results-count">{items.length} {items.length === 1 ? 'resultado' : 'resultados'}</p>

          <div className="cards-grid">
            {items.map((item) => (
              <ServiceCard key={item.id} item={{ ...item, kind: `Corte ${item.gender.toLowerCase()}` }} />
            ))}
          </div>

          {items.length === 0 && (
            <div className="empty-state">
              <p className="empty-title">No encontramos ese corte</p>
              <p className="empty-text">Probá con otro nombre o cambiá el filtro.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

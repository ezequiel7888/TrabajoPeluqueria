import { useState } from 'react';
import { products } from '../data/catalog';
import { formatPrice } from '../data/format';
import { useCart } from '../context/CartContext';
import { IconCart, IconSparkle, IconCheck } from '../components/Icons';

export default function Products() {
  const { addItem } = useCart();
  const [added, setAdded] = useState(null);

  const handleAdd = (product) => {
    addItem(product);
    setAdded(product.id);
    setTimeout(() => setAdded(null), 1200);
  };

  return (
    <div className="page">
      <section className="page-hero">
        <div className="page-hero-bg" aria-hidden="true">
          <img src="https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=1600&h=900&fit=crop&auto=format&q=70" alt="" />
          <div className="page-hero-overlay" />
        </div>
        <div className="container page-hero-content">
          <p className="eyebrow hero-eyebrow"><span className="eyebrow-line" />Tienda del estudio</p>
          <h1 className="page-hero-title">Productos &amp; <span className="hero-accent">Cuidado</span></h1>
          <p className="page-hero-lead">La misma calidad profesional que usamos en el salón, ahora en tu casa. Shampoos, cremas y tratamientos seleccionados para tu cabello.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading-row">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" />Selección profesional</p>
              <h2 className="section-title">Llevate el cuidado Aura</h2>
            </div>
            <div className="section-note"><IconSparkle size={18} /><span>Fórmulas de calidad profesional</span></div>
          </div>

          <div className="products-grid">
            {products.map((p) => (
              <article className="card product-card" key={p.id}>
                <div className="card-media product-media">
                  <img src={p.image} alt={p.name} loading="lazy" />
                  <span className="card-tag">{p.category}</span>
                </div>
                <div className="card-body">
                  <div className="card-top">
                    <p className="card-kind">{p.category}</p>
                    <h3 className="card-title">{p.name}</h3>
                    <p className="card-desc">{p.description}</p>
                  </div>
                  <div className="card-meta">
                    <span className="card-price">{formatPrice(p.price)}</span>
                  </div>
                  <button
                    className={`btn btn-block ${added === p.id ? 'btn-added' : 'btn-primary'}`}
                    onClick={() => handleAdd(p)}
                  >
                    {added === p.id ? <><IconCheck size={18} /> Agregado</> : <><IconCart size={18} /> Agregar al carrito</>}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container perks-grid">
          <div className="perk">
            <span className="perk-icon">✦</span>
            <div>
              <h4>Calidad profesional</h4>
              <p>Productos elegidos por estilistas con experiencia real en salón.</p>
            </div>
          </div>
          <div className="perk">
            <span className="perk-icon">✦</span>
            <div>
              <h4>Asesoramiento</h4>
              <p>Te ayudamos a elegir lo que tu tipo de cabello realmente necesita.</p>
            </div>
          </div>
          <div className="perk">
            <span className="perk-icon">✦</span>
            <div>
              <h4>Retiro en el estudio</h4>
              <p>Comprá online y retiralo cuando vengas por tu próximo turno.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

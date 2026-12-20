import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../data/format';
import { IconTrash, IconCart, IconArrow, IconClose } from '../components/Icons';
import { useState } from 'react';

export default function Cart() {
  const { items, removeItem, updateQty, clear, total, count } = useCart();
  const [name, setName] = useState('');

  const handleWhatsAppSubmit = (event) => {
    event.preventDefault();
    const message = `Hola, soy ${name.trim()}. Quiero reservar estos productos:\n${items.map(i => `- ${i.name} x${i.qty} (${formatPrice(i.price * i.qty)})`).join('\n')}\nTotal: ${formatPrice(total)}`;
    window.open(`https://wa.me/5493518116946?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="page">
      <section className="page-hero page-hero-soft page-hero-compact">
        <div className="page-hero-bg" aria-hidden="true">
          <img src="https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=1600&h=900&fit=crop&auto=format&q=70" alt="" />
          <div className="page-hero-overlay" />
        </div>
        <div className="container page-hero-content">
          <p className="eyebrow hero-eyebrow"><span className="eyebrow-line" />Tu selección</p>
          <h1 className="page-hero-title">Carrito</h1>
          <p className="page-hero-lead">Revisá tus productos antes de finalizar. El pago y retiro se realizan en el estudio.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {items.length === 0 ? (
            <div className="empty-cart">
              <div className="empty-cart-icon"><IconCart size={40} /></div>
              <h2>Tu carrito está vacío</h2>
              <p>Descubrí nuestros productos profesionales para el cuidado de tu cabello.</p>
              <Link to="/productos" className="btn btn-primary">Ver productos <IconArrow size={18} /></Link>
            </div>
          ) : (
            <div className="cart-layout">
              <div className="cart-items">
                <div className="cart-header">
                  <span>Producto</span>
                  <span className="cart-col-price">Precio</span>
                  <span className="cart-col-qty">Cantidad</span>
                  <span className="cart-col-sub">Subtotal</span>
                </div>
                {items.map((item) => (
                  <div className="cart-row" key={item.id}>
                    <div className="cart-product">
                      <img src={item.image} alt={item.name} className="cart-thumb" />
                      <div>
                        <p className="cart-name">{item.name}</p>
                        <p className="cart-cat">{item.category}</p>
                        <button className="cart-remove-mobile" onClick={() => removeItem(item.id)}>Quitar</button>
                      </div>
                    </div>
                    <div className="cart-col-price cart-price">{formatPrice(item.price)}</div>
                    <div className="cart-col-qty">
                      <div className="qty-control">
                        <button className="qty-btn" aria-label="Disminuir" onClick={() => updateQty(item.id, -1)}>−</button>
                        <span className="qty-num">{item.qty}</span>
                        <button className="qty-btn" aria-label="Aumentar" onClick={() => updateQty(item.id, 1)}>+</button>
                      </div>
                    </div>
                    <div className="cart-col-sub cart-subtotal">
                      <span>{formatPrice(item.price * item.qty)}</span>
                      <button className="icon-btn remove-btn" aria-label="Quitar producto" onClick={() => removeItem(item.id)}>
                        <IconTrash size={18} />
                      </button>
                    </div>
                  </div>
                ))}
                <div className="cart-actions-row">
                  <Link to="/productos" className="link-back">← Seguir comprando</Link>
                  <button className="btn btn-ghost" onClick={clear}><IconClose size={16} /> Vaciar carrito</button>
                </div>
              </div>

              <div className="cart-summary">
                <h2 className="summary-title">Resumen</h2>
                <div className="summary-line">
                  <span>Productos ({count})</span>
                  <span>{formatPrice(total)}</span>
                </div>
                <div className="summary-line">
                  <span>Retiro</span>
                  <span className="summary-free">En el estudio</span>
                </div>
                <div className="summary-divider" />
                <div className="summary-line summary-total">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
                <form className="cart-whatsapp-form" onSubmit={handleWhatsAppSubmit}>
                  <label className="field">
                    <span className="field-label">Tu nombre</span>
                    <input className="input" type="text" name="name" autoComplete="name" placeholder="¿Cómo te llamás?" minLength="2" value={name} onChange={(event) => setName(event.target.value)} required />
                  </label>
                  <button className="btn btn-primary btn-block" type="submit">Consultar por WhatsApp</button>
                </form>
                <p className="summary-note">Coordinamos el pago y el retiro directamente con vos por WhatsApp.</p>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

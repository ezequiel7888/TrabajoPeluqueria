import { useState } from 'react';
import { Link } from 'react-router-dom';
import { IconArrow, IconClock, IconPin, IconPhone, IconWhatsApp } from '../components/Icons';

const PHONE = '+54 11 4000-0000';
const WHATSAPP = '5491100000000';

export default function Contact() {
  const [sent, setSent] = useState(false);
  const handleSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = `Hola, soy ${data.get('name')}.\nEmail: ${data.get('email')}\nTeléfono: ${data.get('phone')}\n\nConsulta:\n${data.get('message')}`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    setSent(true);
    event.currentTarget.reset();
  };

  return (
    <div className="page">
      <section className="page-hero page-hero-soft">
        <div className="page-hero-bg" aria-hidden="true"><img src="https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?w=1600&h=900&fit=crop&auto=format&q=70" alt="" /><div className="page-hero-overlay" /></div>
        <div className="container page-hero-content">
          <p className="eyebrow hero-eyebrow"><span className="eyebrow-line" />Estamos para ayudarte</p>
          <h1 className="page-hero-title">Hablemos de <span className="hero-accent">tu próximo look</span></h1>
          <p className="page-hero-lead">Escribinos para resolver una duda, consultar un servicio o preparar tu próxima visita.</p>
        </div>
      </section>
      <section className="section">
        <div className="container contact-layout">
          <div className="contact-main">
            <p className="eyebrow"><span className="eyebrow-line" />Dejanos tu consulta</p>
            <h2 className="section-title">¿En qué te podemos ayudar?</h2>
            <p className="section-lead">Completá el formulario y se abrirá WhatsApp con tu mensaje listo para enviar.</p>
            <form className="contact-form" onSubmit={handleSubmit}>
              <label className="field"><span className="field-label">Nombre</span><input className="input" name="name" type="text" autoComplete="name" placeholder="Tu nombre" minLength="2" required /></label>
              <label className="field"><span className="field-label">Email</span><input className="input" name="email" type="email" autoComplete="email" placeholder="tu@email.com" required /></label>
              <label className="field"><span className="field-label">Teléfono</span><input className="input" name="phone" type="tel" autoComplete="tel" placeholder="11 5555-5555" minLength="8" required /></label>
              <label className="field"><span className="field-label">Mensaje</span><textarea className="input input-textarea" name="message" rows="5" placeholder="Contanos qué necesitás..." minLength="10" required /></label>
              <button className="btn btn-primary" type="submit"><IconWhatsApp size={18} /> Enviar por WhatsApp <IconArrow size={17} /></button>
              {sent && <p className="contact-feedback" role="status">Se abrió WhatsApp con tu consulta. Revisá el mensaje y tocá enviar para contactarnos.</p>}
            </form>
          </div>
          <aside className="contact-aside">
            <div className="contact-info-card"><p className="eyebrow"><span className="eyebrow-line" />Estudio Aura</p><h2>Pasá a visitarnos</h2>
              <a className="contact-detail" href="https://www.google.com/maps/search/?api=1&query=Av.+Siempre+Viva+742%2C+CABA"><span className="contact-icon"><IconPin size={20} /></span><span><strong>Dirección</strong><small>Av. Siempre Viva 742, CABA</small><em>Cómo llegar <IconArrow size={14} /></em></span></a>
              <a className="contact-detail" href="tel:+541140000000"><span className="contact-icon"><IconPhone size={19} /></span><span><strong>Teléfono</strong><small>{PHONE}</small></span></a>
              <a className="contact-detail" href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer"><span className="contact-icon"><IconWhatsApp size={20} /></span><span><strong>WhatsApp</strong><small>Escribinos directamente</small></span></a>
              <div className="contact-detail contact-hours"><span className="contact-icon"><IconClock size={20} /></span><span><strong>Horarios</strong><small>Lunes a sábado<br />09:00 a 19:00</small><small className="muted">Domingos cerrado</small></span></div>
              <Link to="/turnos" className="btn btn-primary contact-book">Reservar turno <IconArrow size={17} /></Link>
            </div>
          </aside>
        </div>
      </section>
      <section className="contact-map-wrap"><div className="container"><iframe className="contact-map" title="Mapa de Estudio Aura en Av. Siempre Viva 742, CABA" src="https://maps.google.com/maps?q=Av.%20Siempre%20Viva%20742%2C%20CABA&t=&z=14&ie=UTF8&iwloc=&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div></section>
    </div>
  );
}

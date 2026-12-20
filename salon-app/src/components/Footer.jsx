import { Link } from 'react-router-dom';
import { IconScissors, IconInstagram, IconWhatsApp, IconPin, IconPhone, IconClock } from './Icons';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="brand brand-footer">
            <span className="brand-mark"><IconScissors size={22} /></span>
            <span className="brand-name">Estudio <em>Aura</em></span>
          </div>
          <p className="footer-tagline">Peluquería profesional donde cada corte es una expresión de tu estilo.</p>
          <div className="footer-socials">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="social-btn"><IconInstagram size={18} /></a>
            <a href="https://wa.me/5491100000000" target="_blank" rel="noreferrer" aria-label="WhatsApp" className="social-btn"><IconWhatsApp size={18} /></a>
          </div>
        </div>

        <div className="footer-col">
          <h4 className="footer-title">Explorar</h4>
          <ul className="footer-links">
            <li><Link to="/hombres">Cortes de Hombres</Link></li>
            <li><Link to="/mujeres">Cortes de Mujeres</Link></li>
            <li><Link to="/catalogo">Catálogo</Link></li>
            <li><Link to="/productos">Productos</Link></li>
            <li><Link to="/turnos">Reservar turno</Link></li>
            <li><Link to="/galeria">Galería</Link></li>
            <li><Link to="/equipo">Nuestro equipo</Link></li>
            <li><Link to="/contacto">Contacto</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-title">El Estudio</h4>
          <ul className="footer-contact">
            <li><IconPin size={16} /><span>Av. Siempre Viva 742, CABA</span></li>
            <li><IconPhone size={16} /><span>+54 11 4000-0000</span></li>
            <li><IconClock size={16} /><span>Lun a Sáb: 09:00 - 19:00</span></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-title">Nuestra promesa</h4>
          <p className="footer-note">Cuidamos tu imagen con técnica, productos de calidad y una atención personalizada en cada visita.</p>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>© {new Date().getFullYear()} Estudio Aura. Todos los derechos reservados.</span>
          <span className="footer-made">Hecho con dedicación ✦</span>
        </div>
      </div>
    </footer>
  );
}

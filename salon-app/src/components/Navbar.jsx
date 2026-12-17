import { NavLink, Link } from 'react-router-dom';
import { useState } from 'react';
import { IconScissors, IconCart, IconMenu, IconClose } from './Icons';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);

  const navClass = ({ isActive }) => 'nav-link' + (isActive ? ' active' : '');
  const close = () => setOpen(false);

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="brand" onClick={close} aria-label="Ir al inicio">
          <span className="brand-mark"><IconScissors size={22} /></span>
          <span className="brand-name">Estudio <em>Aura</em></span>
        </Link>

        <button className="menu-toggle" aria-label="Abrir menú" aria-expanded={open} onClick={() => setOpen(v => !v)}>
          {open ? <IconClose size={22} /> : <IconMenu size={22} />}
        </button>

        <nav className={`nav-links ${open ? 'open' : ''}`} aria-label="Principal">
          <NavLink to="/" end className={navClass} onClick={close}>Inicio</NavLink>
          <NavLink to="/hombres" className={navClass} onClick={close}>Hombres</NavLink>
          <NavLink to="/mujeres" className={navClass} onClick={close}>Mujeres</NavLink>
          <NavLink to="/catalogo" className={navClass} onClick={close}>Catálogo</NavLink>
          <NavLink to="/productos" className={navClass} onClick={close}>Productos</NavLink>
          <NavLink to="/turnos" className={navClass} onClick={close}>Turnos</NavLink>
          <NavLink to="/carrito" className="nav-cart" onClick={close} aria-label={`Carrito, ${count} items`}>
            <IconCart size={20} />
            <span>Carrito</span>
            {count > 0 && <span className="cart-badge">{count}</span>}
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

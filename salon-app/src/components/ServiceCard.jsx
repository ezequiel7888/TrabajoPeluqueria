import { IconClock } from './Icons';
import { formatPrice } from '../data/format';

export default function ServiceCard({ item, onAction, actionLabel, actionIcon }) {
  return (
    <article className="card service-card">
      <div className="card-media">
        <img src={item.image} alt={item.name} loading="lazy" />
        {item.tag && <span className="card-tag">{item.tag}</span>}
      </div>
      <div className="card-body">
        <div className="card-top">
          <p className="card-kind">{item.kind || 'Servicio'}</p>
          <h3 className="card-title">{item.name}</h3>
          <p className="card-desc">{item.description}</p>
        </div>
        <div className="card-meta">
          <span className="meta-pill"><IconClock size={14} /> {item.duration}</span>
          <span className="card-price">{formatPrice(item.price)}</span>
        </div>
        {onAction && (
          <button className="btn btn-secondary btn-block" onClick={() => onAction(item)}>
            {actionIcon}{actionLabel}
          </button>
        )}
      </div>
    </article>
  );
}

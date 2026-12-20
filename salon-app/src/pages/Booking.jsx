import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useEffect } from 'react';
import { menCuts, womenCuts, timeSlots } from '../data/catalog';
import { formatPrice } from '../data/format';
import { IconCalendar, IconClock, IconCheck, IconUser, IconPhone, IconScissors, IconClose, IconTrash, IconWhatsApp } from '../components/Icons';

const STORAGE_KEY = 'aura_bookings';
const SALON_WHATSAPP = '5493518116946';

function loadBookings() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; } catch { return []; }
}
function saveBookings(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}
function toISODate(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}
function formatLongDate(iso) {
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long' });
}
function buildDays(count = 21) {
  const days = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  for (let i = 0; i < count; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    if (d.getDay() === 0) continue; // domingo cerrado
    days.push({
      iso: toISODate(d),
      short: d.toLocaleDateString('es-AR', { weekday: 'short' }).replace('.', ''),
      day: d.getDate(),
      month: d.toLocaleDateString('es-AR', { month: 'short' }).replace('.', ''),
    });
  }
  return days;
}

const allServices = [
  { id: 'consult', name: 'Asesoramiento de corte', duration: '30 min', group: 'Asesoramiento' },
  ...menCuts.map(c => ({ ...c, group: 'Hombres' })),
  ...womenCuts.map(c => ({ ...c, group: 'Mujeres' })),
];
const toMinutes = (time) => {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
};
const durationMinutes = (service) => Number.parseInt(service?.duration, 10) || 30;
const bookingMessage = (booking) => [
  `Hola, soy ${booking.name}. Quiero confirmar mi turno en Estudio Aura.`,
  `Servicio: ${booking.serviceName}`,
  `Precio: ${allServices.find((service) => service.id === booking.serviceId)?.price != null ? formatPrice(allServices.find((service) => service.id === booking.serviceId).price) : 'A coordinar'}`,
  `Día: ${formatLongDate(booking.date)}`,
  `Horario: ${booking.time}`,
  `Mi teléfono: ${booking.phone}`,
  booking.notes ? `Nota: ${booking.notes}` : '',
].filter(Boolean).join('\n');

export default function Booking() {
  const [searchParams] = useSearchParams();
  const days = useMemo(() => buildDays(21), []);
  const [bookings, setBookings] = useState(loadBookings);
  const [selectedDate, setSelectedDate] = useState(days[0]?.iso || '');
  const [selectedTime, setSelectedTime] = useState('');
  const [serviceId, setServiceId] = useState(() => searchParams.get('service') || '');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(null);
  const [bookingToCancel, setBookingToCancel] = useState(null);
  const [bookingToView, setBookingToView] = useState(null);
  const [bookingDateFilter, setBookingDateFilter] = useState('all');
  const [bookingTimeFilter, setBookingTimeFilter] = useState('all');

  const selectedService = allServices.find((service) => service.id === serviceId);
  const slotOptions = useMemo(() => timeSlots.map((time) => {
    const start = toMinutes(time);
    const end = start + durationMinutes(selectedService);
    const outsideHours = end > 21 * 60;
    const now = new Date();
    const past = selectedDate === toISODate(now) && start <= now.getHours() * 60 + now.getMinutes();
    const occupied = bookings.some((booking) => {
      if (booking.date !== selectedDate) return false;
      const bookedStart = toMinutes(booking.time);
      const bookedEnd = bookedStart + durationMinutes(allServices.find((service) => service.id === booking.serviceId));
      return start < bookedEnd && end > bookedStart;
    });
    return { time, occupied, past, outsideHours, disabled: outsideHours || occupied || past };
  }), [bookings, selectedDate, selectedService]);

  const bookingDates = useMemo(() => [...new Set(bookings.map((booking) => booking.date))].sort(), [bookings]);
  const visibleBookings = useMemo(() => bookings
    .filter((booking) => bookingDateFilter === 'all' || booking.date === bookingDateFilter)
    .filter((booking) => {
      if (bookingTimeFilter === 'all') return true;
      const minutes = toMinutes(booking.time);
      if (bookingTimeFilter === 'morning') return minutes < 12 * 60;
      if (bookingTimeFilter === 'midday') return minutes >= 12 * 60 && minutes < 15 * 60;
      if (bookingTimeFilter === 'afternoon') return minutes >= 15 * 60 && minutes < 18 * 60;
      return minutes >= 18 * 60;
    })
    .sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time)), [bookings, bookingDateFilter, bookingTimeFilter]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess(null);
    if (!name.trim() || !phone.trim() || !serviceId || !selectedDate || !selectedTime) {
      setError('Completá tu nombre, teléfono, servicio y un horario para confirmar.');
      return;
    }
    const service = allServices.find((item) => item.id === serviceId);
    const selectedStart = toMinutes(selectedTime);
    const selectedEnd = selectedStart + durationMinutes(service);
    const conflict = bookings.some((booking) => {
      if (booking.date !== selectedDate) return false;
      const bookedStart = toMinutes(booking.time);
      const bookedEnd = bookedStart + durationMinutes(allServices.find((item) => item.id === booking.serviceId));
      return selectedStart < bookedEnd && selectedEnd > bookedStart;
    });
    if (conflict) {
      setError('Ese horario se acaba de ocupar. Elegí otro horario disponible.');
      return;
    }
    const booking = {
      id: 'b_' + Date.now(),
      name: name.trim(),
      phone: phone.trim(),
      serviceId,
      serviceName: service?.name || 'Servicio',
      date: selectedDate,
      time: selectedTime,
      notes: notes.trim(),
      createdAt: new Date().toISOString(),
    };
    const next = [...bookings, booking];
    saveBookings(next);
    setBookings(next);
    setSuccess(booking);
    setSelectedTime('');
    setNotes('');
  };

  const cancelBooking = (booking) => {
    if (!booking) return;
    const next = bookings.filter((item) => item.id !== booking.id);
    saveBookings(next);
    setBookings(next);
    if (selectedDate === booking.date) setSelectedTime('');
    setSuccess(null);
    setError('');
    setBookingToCancel(null);
  };

  useEffect(() => {
    if (!bookingToCancel && !bookingToView) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') { setBookingToCancel(null); setBookingToView(null); }
    };
    document.addEventListener('keydown', closeOnEscape);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [bookingToCancel, bookingToView]);

  return (
    <div className="page">
      <section className="page-hero page-hero-soft">
        <div className="page-hero-bg" aria-hidden="true">
          <img src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=1600&h=900&fit=crop&auto=format&q=70" alt="" />
          <div className="page-hero-overlay" />
        </div>
        <div className="container page-hero-content">
          <p className="eyebrow hero-eyebrow"><span className="eyebrow-line" />Agenda online</p>
          <h1 className="page-hero-title">Reservá tu <span className="hero-accent">Turno</span></h1>
          <p className="page-hero-lead">Elegí el día, el horario y el servicio que querés. Te esperamos en el estudio.</p>
        </div>
      </section>

      <section className="section">
        <div className="container booking-layout">
          <div className="booking-main">
            <div className="panel">
              <div className="panel-header">
                <span className="panel-step">1</span>
                <div>
                  <h2 className="panel-title">Elegí un día</h2>
                  <p className="panel-sub">Atendemos de lunes a sábado. Domingos cerrado.</p>
                </div>
              </div>
              <div className="day-picker">
                {days.map((d) => (
                  <button
                    key={d.iso}
                    type="button"
                    className={`day-chip ${selectedDate === d.iso ? 'active' : ''}`}
                    onClick={() => { setSelectedDate(d.iso); setSelectedTime(''); setSuccess(null); setError(''); }}
                  >
                    <span className="day-chip-week">{d.short}</span>
                    <span className="day-chip-num">{d.day}</span>
                    <span className="day-chip-month">{d.month}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="panel">
              <div className="panel-header">
                <span className="panel-step">2</span>
                <div>
                  <h2 className="panel-title">Elegí servicio y horario</h2>
                  <p className="panel-sub">El servicio define cuánto dura tu turno. Horarios para el {formatLongDate(selectedDate)}.</p>
                </div>
              </div>
              <label className="field booking-service-field">
                <span className="field-label"><IconScissors size={15} /> Servicio o corte</span>
                <select className="input" value={serviceId} onChange={(e) => { setServiceId(e.target.value); setSelectedTime(''); setError(''); }} required>
                  <option value="">Elegí qué querés reservar...</option>
                  <option value="consult">Asesoramiento de corte — 30 min</option>
                  <optgroup label="Cortes de hombre">
                    {menCuts.map(c => <option key={c.id} value={c.id}>{c.name} — {c.duration}</option>)}
                  </optgroup>
                  <optgroup label="Cortes de mujer">
                    {womenCuts.map(c => <option key={c.id} value={c.id}>{c.name} — {c.duration}</option>)}
                  </optgroup>
                </select>
              </label>
              <div className="slots-grid">
                {slotOptions.map(({ time, occupied, past, outsideHours, disabled }) => {
                  const selected = selectedTime === time;
                  return (
                    <button
                      key={time}
                      type="button"
                      disabled={disabled}
                      aria-label={`${time}, ${occupied ? 'ocupado' : past ? 'horario pasado' : outsideHours ? 'fuera del horario de cierre' : selected ? 'seleccionado' : 'disponible'}`}
                      className={`slot ${selected ? 'active' : ''} ${occupied ? 'taken' : ''} ${past || outsideHours ? 'past' : ''}`}
                      onClick={() => { setSelectedTime(time); setSuccess(null); setError(''); }}
                    >
                      <IconClock size={14} />
                      <span>{time}</span>
                      {occupied && <small>Ocupado</small>}
                      {!occupied && past && <small>Pasado</small>}
                      {!occupied && !past && outsideHours && <small>Cerrado</small>}
                    </button>
                  );
                })}
              </div>
              <div className="slots-legend">
                <span className="legend-item"><span className="dot dot-free" /> Disponible</span>
                <span className="legend-item"><span className="dot dot-selected" /> Seleccionado</span>
              </div>
            </div>

            <div className="panel">
              <div className="panel-header">
                <span className="panel-step">3</span>
                <div>
                  <h2 className="panel-title">Tus datos</h2>
                  <p className="panel-sub">Completá la información para confirmar la reserva.</p>
                </div>
              </div>

              <form className="booking-form" onSubmit={handleSubmit}>
                <label className="field">
                  <span className="field-label"><IconUser size={15} /> Nombre completo</span>
                  <input className="input" type="text" placeholder="Ej: María González" value={name} onChange={(e) => setName(e.target.value)} />
                </label>
                <label className="field">
                  <span className="field-label"><IconPhone size={15} /> Teléfono</span>
                  <input className="input" type="tel" inputMode="numeric" pattern="[0-9]*" minLength="8" maxLength="15" placeholder="Ej: 3515555555" value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))} />
                </label>
                <label className="field field-full">
                  <span className="field-label">Nota (opcional)</span>
                  <textarea className="input input-textarea" rows="3" placeholder="¿Algo que debamos saber?" value={notes} onChange={(e) => setNotes(e.target.value)} />
                </label>

                {error && <p className="form-error">{error}</p>}

                <div className="form-actions">
                  <button type="submit" className="btn btn-primary btn-lg">
                    <IconCalendar size={18} /> Confirmar turno
                  </button>
                  <p className="form-hint">Sin pago online. Pagás en el estudio.</p>
                </div>
              </form>

              {success && (
                <div className="success-box">
                  <div className="success-icon"><IconCheck size={22} /></div>
                  <div>
                    <h3 className="success-title">¡Turno registrado!</h3>
                    <p className="success-text">
                      <strong>{success.name}</strong>, te esperamos el <strong>{formatLongDate(success.date)}</strong> a las <strong>{success.time}</strong> para <strong>{success.serviceName}</strong>.
                    </p>
                    <p className="success-note">Para que el salón reciba tu solicitud, enviá los datos por WhatsApp.</p>
                    <a className="btn btn-primary booking-whatsapp-link" href={`https://wa.me/${SALON_WHATSAPP}?text=${encodeURIComponent(bookingMessage(success))}`} target="_blank" rel="noreferrer"><IconWhatsApp size={18} /> Enviar reserva por WhatsApp</a>
                  </div>
                </div>
              )}
            </div>
          </div>

          <aside className="booking-aside">
            <div className="panel panel-sticky">
              <div className="panel-header">
                <div>
                  <h2 className="panel-title">Turnos agendados</h2>
                  <p className="panel-sub">Filtrá por fecha y horario.</p>
                </div>
              </div>
              <div className="booking-filters">
                <label className="field"><span className="field-label">Día</span><select className="input" value={bookingDateFilter} onChange={(event) => setBookingDateFilter(event.target.value)}><option value="all">Todos los días</option>{bookingDates.map((date) => <option key={date} value={date}>{formatLongDate(date)}</option>)}</select></label>
                <label className="field"><span className="field-label">Horario</span><select className="input" value={bookingTimeFilter} onChange={(event) => setBookingTimeFilter(event.target.value)}><option value="all">Todo el día</option><option value="morning">Mañana · 09 a 12</option><option value="midday">Mediodía · 12 a 15</option><option value="afternoon">Tarde · 15 a 18</option><option value="evening">Noche · 18 a 21</option></select></label>
              </div>
              {visibleBookings.length === 0 ? (
                <div className="empty-day">
                  <IconCalendar size={28} />
                  <p>{bookings.length ? 'No hay turnos con estos filtros.' : 'Todavía no hay turnos reservados.'}</p>
                  {!bookings.length && <span>¡Sé el primero en agendar!</span>}
                </div>
              ) : (
                <ul className="booking-list">
                  {visibleBookings.map((b) => (
                    <li key={b.id} className="booking-item">
                      <div className="booking-when"><span className="booking-time">{b.time}</span><span className="booking-date">{formatLongDate(b.date)}</span></div>
                      <div className="booking-info">
                        <span className="booking-name">{b.name}</span>
                        <span className="booking-service">{b.serviceName}</span>
                      </div>
                      <button type="button" className="booking-details" onClick={() => setBookingToView(b)}>Ver info</button>
                      <button type="button" className="booking-cancel" onClick={() => setBookingToCancel(b)}>Cancelar</button>
                    </li>
                  ))}
                </ul>
              )}
              <div className="aside-note">
                <p><strong>Horario del estudio</strong></p>
                <p>Lunes a Sábado: 09:00 - 21:00</p>
                <p>Domingos: cerrado</p>
              </div>
            </div>
          </aside>
        </div>
      </section>
      {bookingToCancel && (
        <div className="cancel-modal-backdrop" onClick={(event) => { if (event.target === event.currentTarget) setBookingToCancel(null); }}>
          <section className="cancel-modal" role="dialog" aria-modal="true" aria-labelledby="cancel-modal-title" aria-describedby="cancel-modal-description">
            <button type="button" className="cancel-modal-close" aria-label="Cerrar" autoFocus onClick={() => setBookingToCancel(null)}><IconClose size={20} /></button>
            <div className="cancel-modal-icon"><IconTrash size={23} /></div>
            <p className="eyebrow"><span className="eyebrow-line" />Administrar turno</p>
            <h2 id="cancel-modal-title">¿Cancelar este turno?</h2>
            <p id="cancel-modal-description" className="cancel-modal-copy">Confirmá si querés quitar esta reserva. El horario volverá a quedar disponible.</p>
            <div className="cancel-modal-summary">
              <div><span>Cliente</span><strong>{bookingToCancel.name}</strong></div>
              <div><span>Servicio</span><strong>{bookingToCancel.serviceName}</strong></div>
              <div className="cancel-modal-date"><span>Fecha y hora</span><strong>{formatLongDate(bookingToCancel.date)} · {bookingToCancel.time}</strong></div>
            </div>
            <div className="cancel-modal-actions">
              <button type="button" className="btn btn-secondary" onClick={() => setBookingToCancel(null)}>Mantener turno</button>
              <button type="button" className="btn btn-danger" onClick={() => cancelBooking(bookingToCancel)}>Sí, cancelar turno</button>
            </div>
          </section>
        </div>
      )}
      {bookingToView && (
        <div className="cancel-modal-backdrop" onClick={(event) => { if (event.target === event.currentTarget) setBookingToView(null); }}>
          <section className="cancel-modal booking-info-modal" role="dialog" aria-modal="true" aria-labelledby="booking-info-title" aria-describedby="booking-info-description">
            <button type="button" className="cancel-modal-close" aria-label="Cerrar" autoFocus onClick={() => setBookingToView(null)}><IconClose size={20} /></button>
            <div className="booking-info-icon"><IconCalendar size={22} /></div>
            <p className="eyebrow"><span className="eyebrow-line" />Detalle de reserva</p>
            <h2 id="booking-info-title">Información del turno</h2>
            <p id="booking-info-description" className="cancel-modal-copy">Revisá los datos que se cargaron al reservar.</p>
            <div className="cancel-modal-summary booking-info-summary">
              <div><span>Cliente</span><strong>{bookingToView.name}</strong></div>
              <div><span>Teléfono</span><strong>{bookingToView.phone}</strong></div>
              <div><span>Servicio</span><strong>{bookingToView.serviceName}</strong></div>
              <div><span>Día</span><strong>{formatLongDate(bookingToView.date)}</strong></div>
              <div><span>Horario</span><strong>{bookingToView.time}</strong></div>
              <div className="booking-info-note"><span>Nota</span><strong>{bookingToView.notes || 'Sin nota'}</strong></div>
            </div>
            <div className="cancel-modal-actions"><button type="button" className="btn btn-primary" onClick={() => setBookingToView(null)}>Cerrar información</button></div>
          </section>
        </div>
      )}
    </div>
  );
}

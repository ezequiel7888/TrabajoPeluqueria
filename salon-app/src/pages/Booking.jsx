import { useMemo, useState } from 'react';
import { menCuts, womenCuts, timeSlots } from '../data/catalog';
import { IconCalendar, IconClock, IconCheck, IconUser, IconPhone, IconScissors } from '../components/Icons';

const STORAGE_KEY = 'aura_bookings';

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
  ...menCuts.map(c => ({ ...c, group: 'Hombres' })),
  ...womenCuts.map(c => ({ ...c, group: 'Mujeres' })),
];

export default function Booking() {
  const days = useMemo(() => buildDays(21), []);
  const [bookings, setBookings] = useState(loadBookings);
  const [selectedDate, setSelectedDate] = useState(days[0]?.iso || '');
  const [selectedTime, setSelectedTime] = useState('');
  const [serviceId, setServiceId] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(null);

  const takenSlots = useMemo(() => {
    return new Set(bookings.filter(b => b.date === selectedDate).map(b => b.time));
  }, [bookings, selectedDate]);

  const dayBookings = useMemo(() => {
    return bookings
      .filter(b => b.date === selectedDate)
      .sort((a, b) => a.time.localeCompare(b.time));
  }, [bookings, selectedDate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess(null);
    if (!name.trim() || !phone.trim() || !serviceId || !selectedDate || !selectedTime) {
      setError('Completá tu nombre, teléfono, servicio y un horario para confirmar.');
      return;
    }
    const conflict = bookings.some(b => b.date === selectedDate && b.time === selectedTime);
    if (conflict) {
      setError('Ese horario se acaba de ocupar. Elegí otro horario disponible.');
      return;
    }
    const service = allServices.find(s => s.id === serviceId);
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
                  <h2 className="panel-title">Elegí un horario</h2>
                  <p className="panel-sub">Horarios disponibles para el {formatLongDate(selectedDate)}.</p>
                </div>
              </div>
              <div className="slots-grid">
                {timeSlots.map((t) => {
                  const taken = takenSlots.has(t);
                  const selected = selectedTime === t;
                  return (
                    <button
                      key={t}
                      type="button"
                      disabled={taken}
                      className={`slot ${selected ? 'active' : ''} ${taken ? 'taken' : ''}`}
                      onClick={() => { setSelectedTime(t); setSuccess(null); setError(''); }}
                    >
                      <IconClock size={14} />
                      <span>{t}</span>
                    </button>
                  );
                })}
              </div>
              <div className="slots-legend">
                <span className="legend-item"><span className="dot dot-free" /> Disponible</span>
                <span className="legend-item"><span className="dot dot-taken" /> Ocupado</span>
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
                  <input className="input" type="tel" placeholder="Ej: 11 5555-5555" value={phone} onChange={(e) => setPhone(e.target.value)} />
                </label>
                <label className="field field-full">
                  <span className="field-label"><IconScissors size={15} /> Servicio</span>
                  <select className="input" value={serviceId} onChange={(e) => setServiceId(e.target.value)}>
                    <option value="">Seleccioná un servicio...</option>
                    <optgroup label="Cortes de Hombre">
                      {menCuts.map(c => <option key={c.id} value={c.id}>{c.name} — {c.duration}</option>)}
                    </optgroup>
                    <optgroup label="Cortes de Mujer">
                      {womenCuts.map(c => <option key={c.id} value={c.id}>{c.name} — {c.duration}</option>)}
                    </optgroup>
                  </select>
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
                    <h3 className="success-title">¡Turno reservado!</h3>
                    <p className="success-text">
                      <strong>{success.name}</strong>, te esperamos el <strong>{formatLongDate(success.date)}</strong> a las <strong>{success.time}</strong> para <strong>{success.serviceName}</strong>.
                    </p>
                    <p className="success-note">Si necesitás cancelar, comunicate con el estudio.</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <aside className="booking-aside">
            <div className="panel panel-sticky">
              <div className="panel-header">
                <div>
                  <h2 className="panel-title">Turnos del día</h2>
                  <p className="panel-sub">{formatLongDate(selectedDate)}</p>
                </div>
              </div>
              {dayBookings.length === 0 ? (
                <div className="empty-day">
                  <IconCalendar size={28} />
                  <p>No hay turnos reservados para este día.</p>
                  <span>¡Sé el primero en agendar!</span>
                </div>
              ) : (
                <ul className="booking-list">
                  {dayBookings.map((b) => (
                    <li key={b.id} className="booking-item">
                      <span className="booking-time">{b.time}</span>
                      <div className="booking-info">
                        <span className="booking-name">{b.name}</span>
                        <span className="booking-service">{b.serviceName}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
              <div className="aside-note">
                <p><strong>Horario del estudio</strong></p>
                <p>Lunes a Sábado: 09:00 - 19:00</p>
                <p>Domingos: cerrado</p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

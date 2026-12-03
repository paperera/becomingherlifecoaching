import { useState } from 'react';
import { CalendarDays, Mail } from 'lucide-react';

const bookingOptions = [
  {
    id: 'discovery',
    label: 'Discovery call',
    description: 'Start with a free conversation and explore whether coaching feels right for you.',
    url: 'https://calendly.com/mabney-peace-col/coaching-consultation',
  },
  {
    id: 'session',
    label: 'Coaching session',
    description: 'Choose a time to book a coaching session with Melanie.',
    url: 'https://calendly.com/mabney-peace-col/30min',
  },
] as const;

export default function ContactPage() {
  const [selectedBookingId, setSelectedBookingId] = useState<(typeof bookingOptions)[number]['id']>(() => (
    new URLSearchParams(window.location.search).get('booking') === 'session' ? 'session' : 'discovery'
  ));
  const selectedBooking = bookingOptions.find(({ id }) => id === selectedBookingId);

  if (!selectedBooking) {
    throw new Error(`Unknown booking option: ${selectedBookingId}`);
  }

  const calendlyUrl = `${selectedBooking.url}?embed_type=Inline&hide_gdpr_banner=1&background_color=faf7f0&text_color=292c3d&primary_color=c63c78`;

  return <main className="inner-page">
    <section className="section booking-section" aria-labelledby="booking-title">
      <div className="booking-heading">
        <div className="section-kicker">Booking</div>
        <h2 id="booking-title">Choose your <em>next step.</em></h2>
        <p>Select a booking option to see available times.</p>
      </div>

      <div className="booking-options" aria-label="Booking options">
        {bookingOptions.map((option) => (
          <button
            key={option.id}
            className={`booking-option${selectedBookingId === option.id ? ' selected' : ''}`}
            type="button"
            aria-pressed={selectedBookingId === option.id}
            onClick={() => setSelectedBookingId(option.id)}
          >
            <CalendarDays size={21} aria-hidden="true" />
            <span>{option.label}</span>
          </button>
        ))}
      </div>

      <div className="booking-calendar">
        <div className="booking-calendar-heading">
          <h3>{selectedBooking.label}</h3>
          <p>{selectedBooking.description}</p>
        </div>
        <iframe
          key={selectedBooking.id}
          title={`${selectedBooking.label} booking calendar`}
          src={calendlyUrl}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    </section>

    <section className="section contact-email-section">
      <div>
        <div className="section-kicker">Prefer email?</div>
        <h2>Get in <em>touch.</em></h2>
      </div>
      <div className="about-email contact-email-text">
        <Mail size={20} aria-hidden="true" />
        mabney.peace.col@gmail.com
      </div>
    </section>
  </main>;
}

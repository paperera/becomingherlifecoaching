import { ArrowRight, Check } from 'lucide-react';
import { Link } from 'wouter';

const inclusions = [
  '6 virtual 1:1 coaching sessions (1 hour each)',
  'A supportive space where you can come as you are',
  'A clear, step-by-step guide through the 4 C’s of Becoming Her Coaching Framework',
  'The 4 C’s of Becoming Her Workbook',
  'Email support between sessions',
];

export default function PackagePage() {
  return <main className="inner-page package-page">
    <section className="package-hero">
      <img className="package-hero-mark" src={`${import.meta.env.BASE_URL}logo.png`} alt="" aria-hidden="true" width="72" height="72" />
      <div className="section-kicker">Becoming Her Life Coaching</div>
      <h1>You can move forward with <em>confidence.</em></h1>
    </section>

    <section className="section package-offer">
      <div className="package-offer-heading">
        <div className="section-kicker">The coaching offer</div>
        <h2>Support for the woman you’re <em>becoming.</em></h2>
      </div>
      <p className="package-offer-copy">I help women who feel insecure, overwhelmed, and stuck in patterns of people-pleasing, overthinking, and putting themselves last create healthy boundaries, prioritize self-care, communicate their needs with confidence, and make decisions that honor who they are and where God is leading them.</p>
    </section>

    <section className="section package-details" aria-labelledby="package-title">
      <div className="package-card">
        <div className="section-kicker">A guided coaching journey</div>
        <h2 id="package-title">Becoming Her <em>on Purpose</em></h2>
        <h3>What’s included</h3>
        <ul className="package-inclusions">
          {inclusions.map((inclusion) => (
            <li key={inclusion}><Check size={17} aria-hidden="true" />{inclusion}</li>
          ))}
        </ul>

        <div className="package-investment">
          <div>
            <div className="section-kicker">Investment</div>
            <p className="package-price">$498</p>
          </div>
          <div className="package-payment-plan">
            <strong>Payment plan</strong>
            <p>3 payments of $166</p>
            <small>First payment is due when booking your first session.</small>
          </div>
        </div>

        <Link
          className="button package-book-button"
          href="/contact?booking=session"
          data-testid="link-package-book-session"
        >
          Book a Coaching Session <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </section>
  </main>;
}

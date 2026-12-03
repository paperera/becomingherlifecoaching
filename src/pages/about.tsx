import { CalendarDays, Mail } from 'lucide-react';
import { Link } from 'wouter';

export default function AboutPage() {
  return <main className="inner-page">
    <section className="inner-hero about-hero">
      <div className="inner-copy">
        <div className="eyebrow">About the Coach</div>
        <h1>Meet Coach <em>Melanie Abney</em></h1>
      </div>
      <div className="inner-image about-photo-placeholder" role="img" aria-label="Portrait of Melanie Abney to be added">
        <span>Melanie’s photo</span>
      </div>
    </section>

    <section className="section story-grid">
      <div>
        <div className="section-kicker">My story</div>
        <h2>Guided by experience.<br /><em>Called to serve.</em></h2>
      </div>
      <div className="story-copy">
        <p>After 20 years in education as a School Counselor, I spent years guiding students through challenges, helping them find their voices, and supporting their emotional growth. Over time, God began stirring a deeper calling within me—a desire to walk alongside women in a more personal and spiritual way.</p>
        <p>Through my coaching practice, I create a warm and inviting space where women can feel seen, valued, and supported. Becoming Her Life Coaching is a space for women to slow down, reconnect with God, and move forward with greater confidence and clarity.</p>
        <p>I believe that true confidence isn’t about striving and performing—it’s about resting in the truth of God’s Word and allowing His Spirit to renew our minds and hearts. My coaching framework brings together faith, spiritual insight, and purposeful guidance to help women be all that God created them to be.</p>
      </div>
    </section>

    <section className="section quick-links">
      <div className="quick-links-heading">
        <div className="section-kicker">Quick Links</div>
        <h2>Take the next <em>step.</em></h2>
      </div>
      <div className="quick-links-list">
        <Link href="/contact?booking=discovery" className="quick-link">
          <CalendarDays size={22} aria-hidden="true" />
          <span>Book a discovery call</span>
        </Link>
        <Link href="/contact?booking=session" className="quick-link">
          <CalendarDays size={22} aria-hidden="true" />
          <span>Book a coaching session</span>
        </Link>
      </div>
    </section>

    <section className="section about-contact">
      <div>
        <div className="section-kicker">Contact</div>
        <h2>Melanie <em>Abney</em></h2>
      </div>
      <Link href="/contact" className="about-email">
        <Mail size={20} aria-hidden="true" />
        Contact Melanie
      </Link>
    </section>
  </main>;
}

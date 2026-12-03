import { ArrowRight, Heart, Sparkles, Star } from 'lucide-react';
import { Link } from 'wouter';

export default function CoachingPage() {
  return <main className="inner-page">
    <section className="coaching-page">
      <header className="coaching-intro">
        <div className="section-kicker">A faith-centered coaching space</div>
        <h1>You don’t have to shrink to fit where God is <em>calling you.</em></h1>
        <p>Becoming Her Life Coaching is a safe place where women are encouraged to challenge limiting beliefs, recognize the lies that have kept them stuck, and renew their minds with God’s truth.</p>
        <Link className="button" href="/package" data-testid="link-explore-coaching-offer">
          Explore Coaching Offer <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </header>
    </section>

    <section className="coaching-themes-band">
      <div className="coaching-themes" aria-label="Identity, confidence, clarity, and purpose">
        <span>Identity</span><b aria-hidden="true">*</b>
        <span>Confidence</span><b aria-hidden="true">*</b>
        <span>Clarity</span><b aria-hidden="true">*</b>
        <span>Purpose</span>
      </div>
    </section>

    <section className="coaching-statements-section">
      <div className="coaching-statements-heading">
        <div className="section-kicker">Does this sound familiar?</div>
        <h2>You’re ready for a <em>new way forward.</em></h2>
      </div>
      <div className="coaching-statements">
        <article>
          <p>Are you tired of people-pleasing and ready to start choosing yourself without feeling guilty?</p>
        </article>
        <div className="coaching-divider" aria-hidden="true"><Heart size={19} /></div>
        <article>
          <p>Are you ready to stop shrinking and start embracing the woman God created you to be?</p>
        </article>
        <div className="coaching-divider" aria-hidden="true"><Star size={19} /></div>
        <article>
          <p>Are you tired of silencing your voice and ready to start communicating your needs clearly and confidently?</p>
        </article>
        <div className="coaching-divider" aria-hidden="true"><Sparkles size={19} /></div>
        <article>
          <p>Are you ready to stop overthinking and start making intentional decisions aligned with where God is leading you?</p>
        </article>
      </div>
    </section>

    <section className="coaching-close">
      <img className="coaching-close-mark" src={`${import.meta.env.BASE_URL}logo.png`} alt="" aria-hidden="true" width="56" height="56" />
      <div className="section-kicker">Your next step</div>
        <h1>It’s Time to Become <em>Her!</em></h1>
        <p>Let’s take the next step together.</p>
        <p>Click below to schedule a free discovery call.</p>
        <Link
          className="button coaching-discovery-button"
          href="/contact?booking=discovery"
          data-testid="link-coaching-discovery-call"
        >
          Discovery Call
        </Link>
    </section>
  </main>;
}

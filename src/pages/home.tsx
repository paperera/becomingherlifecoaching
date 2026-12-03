import { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, Pause, Play } from 'lucide-react';
import { Link } from 'wouter';

const brandSlides = [
  {
    src: 'becoming-her-brand.png',
    alt: 'Becoming Her Life Coaching — Walk Confidently and Boldly in Your Calling',
  },
  {
    src: 'becoming-her-brand-card.png',
    alt: 'Becoming Her Life Coaching brand artwork featuring Melanie Abney and contact information',
  },
];

function BrandArtworkCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotionPreference = () => setPrefersReducedMotion(motionPreference.matches);
    motionPreference.addEventListener('change', updateMotionPreference);
    return () => motionPreference.removeEventListener('change', updateMotionPreference);
  }, []);

  useEffect(() => {
    if (paused || prefersReducedMotion) return;

    const intervalId = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % brandSlides.length);
    }, 6000);

    return () => window.clearInterval(intervalId);
  }, [paused, prefersReducedMotion]);

  return (
    <div className="hero-visual hero-brand-visual" role="group" aria-label="Becoming Her brand images">
      <div className="hero-brand-art-frame">
        {brandSlides.map((slide, index) => (
          <img
            key={slide.src}
            className={`hero-brand-slide${index === activeIndex ? ' active' : ''}`}
            src={`${import.meta.env.BASE_URL}${slide.src}`}
            alt={index === activeIndex ? slide.alt : ''}
            aria-hidden={index !== activeIndex}
            width={index === 0 ? 768 : 1152}
            height={768}
            fetchPriority={index === 0 ? 'high' : undefined}
          />
        ))}
      </div>
      {!prefersReducedMotion && (
        <button
          className="hero-carousel-toggle"
          type="button"
          aria-label={paused ? 'Resume image rotation' : 'Pause image rotation'}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
        </button>
      )}
    </div>
  );
}

export default function HomePage() {
  return <main>
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero-copy">
        <div className="eyebrow reveal">Our Mission</div>
        <h1 className="reveal-delay" id="hero-title">Walk Confidently and Boldly <em>in Your Calling</em></h1>
        <p className="reveal-delay">To empower Christian women to overcome patterns of self-doubt and self-sabotage by rediscovering their identity in Christ, rebuilding their confidence, and embracing the purpose God designed for them.</p>
        <p className="coach-byline">Life coaching with Melanie Abney</p>
        <div className="hero-actions reveal-delay">
          <Link className="button" href="/coaching" data-testid="link-home-coaching">Explore the approach <ArrowRight size={15} /></Link>
          <Link className="text-link" href="/about" data-testid="link-home-about">Meet Melanie</Link>
        </div>
      </div>
      <BrandArtworkCarousel />
    </section>
    <div className="ticker" aria-label="Identity, confidence, clarity, and purpose">
      <span>Identity <i /></span><span>Confidence <i /></span><span>Clarity <i /></span><span>Purpose <i /></span>
    </div>
    <section className="section intro" id="approach">
      <div><div className="section-kicker">A gentle place to start</div><h2>You don’t have to have it all figured <em>out.</em></h2></div>
      <div className="intro-text">
        <p>Maybe something has shifted. Maybe the life you built no longer fits quite right. Or maybe there’s a quiet voice asking for change, and you’re ready to listen.</p>
        <p>Becoming Her Life Coaching is here for women considering what comes next. Coaching offers a supportive space to pause, reflect on what matters to you, and find a way forward that feels like your own.</p>
        <div className="pullquote">“You can begin before you feel completely ready.”</div>
      </div>
    </section>
    <section className="section change">
      <div className="change-visual"><img src={`${import.meta.env.BASE_URL}threshold-still-life.png`} alt="" width="1024" height="768" loading="lazy" /><div className="change-caption">A moment to meet yourself where you are.</div></div>
      <div className="change-content">
        <div className="section-kicker">Your life, your pace</div><h2>Change doesn’t have to start with a <em>grand plan.</em></h2>
        <p>It can start with noticing what feels heavy, what feels hopeful, and what you’ve been setting aside. Coaching isn’t about being told who to become. It’s a conversation that helps you hear your own answers more clearly.</p>
        <div className="pillars">
          <article className="pillar"><span className="pillar-num">01</span><div><h3>Make room for clarity</h3><p>Slow the noise and name what’s really asking for your attention.</p></div></article>
          <article className="pillar"><span className="pillar-num">02</span><div><h3>Reconnect with what matters</h3><p>Explore your values, your needs, and the kind of life you want to shape.</p></div></article>
          <article className="pillar"><span className="pillar-num">03</span><div><h3>Choose a next step</h3><p>Find a practical way forward that feels meaningful and manageable to you.</p></div></article>
        </div>
      </div>
    </section>
    <section className="section process" id="how-it-works">
      <div className="section-kicker">A simple way to begin</div><h2>Start with where you are.<br /><em>Go one step at a time.</em></h2>
      <p className="process-lead">There’s no perfect starting point. Coaching can be a thoughtful place to explore a question, a transition, or simply the feeling that something needs to change.</p>
      <div className="steps">
        <article className="step"><span className="step-no">01</span><h3>Notice</h3><p>Get curious about what’s happening now—without needing to judge it or solve everything at once.</p></article>
        <article className="step"><span className="step-no">02</span><h3>Explore</h3><p>Talk through what matters to you, what might be in the way, and what you’d like to feel more of.</p></article>
        <article className="step"><span className="step-no">03</span><h3>Move gently</h3><p>Consider a next step that fits your life today. Your direction and pace remain yours to choose.</p></article>
      </div>
    </section>
    <section className="section truth">
      <div><div className="section-kicker" style={{ color: '#edc75e' }}>A note on coaching</div><h2>Supportive, practical, and centered on <em>you.</em></h2></div>
      <div className="truth-copy"><p>Life coaching is a collaborative process for reflection, goal-setting, and personal growth. A coach may ask questions, listen, and help you consider options and actions that align with your own priorities.</p><p>It isn’t therapy, medical care, or a promise of specific results. If you need mental-health support, a licensed professional can help you find care suited to your needs.</p><div className="truth-note">No fixing. No one-size-fits-all path. Just a place to begin.</div></div>
    </section>
    <section className="section cta" id="begin">
      <div className="section-kicker">Your next chapter can start quietly</div><h2>You don’t need the whole map.<br /><em>Just a place to begin.</em></h2>
      <p>Take a moment with the approach, return to a question that stayed with you, or simply let the idea settle. Your next step belongs to you.</p>
      <Link className="button" href="/contact" data-testid="link-home-contact">Explore a next step <ArrowDown size={15} /></Link>
      <p className="cta-small">Choose a discovery call or coaching session time that feels right for you.</p>
    </section>
  </main>;
}

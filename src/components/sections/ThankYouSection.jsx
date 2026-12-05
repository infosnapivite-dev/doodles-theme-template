import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { IntertwinedHearts, DoodleHeart, DoodleDivider } from '../../assets/illustrations/Doodles';
import { gsap, resolveScroller, useScrollContext } from '../../utils/gsapSetup';

/**
 * Section 5: Finale ("Thank You!")
 * - Height: 100% of mobile screen height (mobile-screen-section)
 * - Directly follows Dress Code section (RSVP completely omitted).
 * - Decorative divider at top
 * - Tilted (-6deg) stacked header: "THANK" / "YOU! ♡"
 * - Gratitude Copy in charcoal handwritten script (2 stanzas)
 * - Closing Motif: Two intertwined black outline hearts with radiating sketchbursts
 * - Interactive heart tap with playful romantic confetti!
 */
export default function ThankYouSection() {
  const [hasCelebrated, setHasCelebrated] = useState(false);
  const sectionRef = useRef(null);
  const { scrollRef, isMobile } = useScrollContext();

  useEffect(() => {
    const scroller = resolveScroller(scrollRef, isMobile);
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          scroller,
          start: 'top 76%',
          toggleActions: 'play none none reverse',
        },
      });

      tl.from('.thankyou-divider', {
        scaleX: 0.4,
        opacity: 0,
        duration: 0.6,
      })
        .from(
          '.thankyou-header',
          {
            y: -18,
            opacity: 0,
            rotation: -12,
            duration: 0.7,
          },
          '-=0.35'
        )
        .from(
          '.thankyou-stanza',
          {
            y: 16,
            opacity: 0,
            stagger: 0.16,
            duration: 0.65,
          },
          '-=0.4'
        )
        .from(
          '.thankyou-hearts-wrap',
          {
            scale: 0.75,
            y: 16,
            opacity: 0,
            duration: 0.75,
            ease: 'back.out(1.6)',
          },
          '-=0.3'
        )
        .from(
          '.thankyou-hint',
          {
            y: 8,
            opacity: 0,
            duration: 0.45,
          },
          '-=0.25'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, [scrollRef, isMobile]);

  const triggerHeartsConfetti = (e) => {
    setHasCelebrated(true);
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;

    confetti({
      origin: { x, y },
      particleCount: 35,
      spread: 60,
      startVelocity: 20,
      colors: ['#D66865', '#232323', '#EFCFD4', '#B59E88'],
      shapes: ['circle'],
      scalar: 0.9,
      ticks: 120,
      gravity: 0.8
    });
  };

  return (
    <section
      ref={sectionRef}
      className="mobile-screen-section thank-you-section text-center gpu-accelerated"
    >
      {/* Decorative transition divider at top */}
      <div
        className="thankyou-divider"
        style={{ width: '100%', maxWidth: '280px', marginTop: '6px' }}
      >
        <DoodleDivider />
      </div>

      {/* Header Lockup: Tilted (-6deg) Stacked "THANK" / "YOU! ♡" */}
      <div
        className="thankyou-header header-lockup flex items-center justify-center gpu-accelerated"
        style={{
          transform: 'rotate(-6deg)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px'
        }}
      >
        <div
          style={{
            fontFamily: "'Amatic SC', 'Patrick Hand', cursive",
            fontSize: '52px',
            fontWeight: 700,
            lineHeight: '0.88',
            letterSpacing: '3px',
            color: '#232323',
            textAlign: 'center'
          }}
        >
          <div>THANK</div>
          <div>YOU!</div>
        </div>
        <div style={{ marginTop: '12px' }}>
          <DoodleHeart size={24} color="#D66865" strokeWidth={2.4} />
        </div>
      </div>

      {/* Gratitude Copy in Centered Charcoal Handwritten Script */}
      <div
        className="gratitude-copy flex flex-col items-center gpu-accelerated"
        style={{
          fontFamily: "'Caveat', cursive",
          fontSize: '22px',
          fontWeight: 500,
          lineHeight: '1.38',
          color: '#232323',
          maxWidth: '280px',
          margin: '0 auto',
          letterSpacing: '0.4px'
        }}
      >
        {/* Stanza 1 */}
        <p className="thankyou-stanza" style={{ marginBottom: '14px' }}>
          We are so happy<br />
          to have you with us<br />
          on this special day!
        </p>

        {/* Stanza 2 */}
        <p className="thankyou-stanza">
          Your love, support<br />
          and presence mean<br />
          the world to us.
        </p>
      </div>

      {/* Closing Motif: Two Intertwined Hearts with Radiating Sketchbursts */}
      <div
        className="thankyou-hearts-wrap"
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '8px' }}
      >
        <motion.button
          type="button"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={triggerHeartsConfetti}
          className="cursor-pointer gpu-accelerated"
          title="Tap with love!"
          style={{
            background: 'transparent',
            border: 'none',
            outline: 'none',
            padding: '6px',
            cursor: 'pointer'
          }}
        >
          <IntertwinedHearts size={82} color="#232323" />
        </motion.button>

        {/* Subtle hint below intertwined hearts */}
        <div
          className="thankyou-hint"
          style={{
            fontFamily: "'Patrick Hand', cursive",
            fontSize: '12px',
            color: '#D66865',
            marginTop: '4px',
            opacity: 0.85
          }}
        >
          {hasCelebrated ? 'With all our love ♡ Aarav & Meera' : 'tap for love ♡'}
        </div>
      </div>
    </section>
  );
}

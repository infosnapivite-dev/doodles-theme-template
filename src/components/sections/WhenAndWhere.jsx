import React, { useEffect, useRef } from 'react';
import ClockDoodle from '../../assets/illustrations/ClockDoodle';
import OliveBarnSketch from '../../assets/illustrations/OliveBarnSketch';
import { DoodleHeart, DoodlePin, DoodleArrow, SketchBurst } from '../../assets/illustrations/Doodles';
import { gsap, resolveScroller, useScrollContext, animateSvgDraw } from '../../utils/gsapSetup';

/**
 * Section 2: Ceremony Time & Venue ("When & Where?")
 * - Height: 100% of mobile screen height (mobile-screen-section)
 * - Tilted (-8deg) stacked doodle header "WHEN & WHERE? ♡"
 * - Arrival time "14:30 PM" in coral-red + ClockDoodle at 2:30
 * - "The Olive Barn" coral-red script
 * - 2-Column venue lockup: OliveBarnSketch (left) & address (right)
 * - Full-width hand-drawn bordered CTA button: "VIEW THE MAP →" flanked by sketchbursts
 * - Bottom right doodle note: "CAN'T WAIT TO SEE YOU! ♡"
 */
export default function WhenAndWhere() {
  const mapUrl = 'https://maps.google.com/?q=The+Gulmohar+Estate+Alibaug+402201';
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

      tl.from('.when-header', {
        y: -18,
        opacity: 0,
        rotation: -13,
        duration: 0.7,
      })
        .from(
          '.when-time-clock',
          {
            scale: 0.86,
            y: 14,
            opacity: 0,
            duration: 0.7,
            ease: 'back.out(1.4)',
          },
          '-=0.45'
        )
        .from(
          '.when-venue-name',
          {
            y: 14,
            opacity: 0,
            duration: 0.55,
          },
          '-=0.4'
        )
        .from(
          '.when-barn-col',
          {
            x: -24,
            opacity: 0,
            duration: 0.7,
          },
          '-=0.35'
        )
        .from(
          '.when-address-col',
          {
            x: 24,
            opacity: 0,
            rotation: -8,
            duration: 0.7,
          },
          '<'
        )
        .from(
          '.cta-wrapper',
          {
            scale: 0.9,
            y: 14,
            opacity: 0,
            duration: 0.65,
            ease: 'back.out(1.5)',
          },
          '-=0.35'
        )
        .add(
          animateSvgDraw('.cta-wrapper .sketch-burst-el path', { duration: 0.45 }),
          '-=0.3'
        )
        .from(
          '.when-note',
          {
            y: 10,
            opacity: 0,
            duration: 0.5,
          },
          '-=0.25'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, [scrollRef, isMobile]);

  return (
    <section
      ref={sectionRef}
      className="mobile-screen-section when-and-where-section text-center gpu-accelerated"
    >
      {/* Section Header: Tilted (-8deg) with Coral Heart */}
      <div
        className="when-header flex items-center justify-center gap-2 gpu-accelerated"
        style={{
          transform: 'rotate(-8deg)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          marginTop: '4px'
        }}
      >
        <h2
          style={{
            fontFamily: "'Amatic SC', 'Patrick Hand', cursive",
            fontSize: '44px',
            fontWeight: 700,
            lineHeight: '1',
            letterSpacing: '2px',
            color: '#232323'
          }}
        >
          WHEN &amp; WHERE?
        </h2>
        <DoodleHeart size={22} color="#D66865" strokeWidth={2.4} />
      </div>

      {/* Arrival Time: Centered Coral-Red */}
      <div
        className="when-time-clock"
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
      >
        <div
          style={{
            fontFamily: "'Patrick Hand', 'Caveat', cursive",
            fontSize: '24px',
            fontWeight: 600,
            color: '#D66865',
            letterSpacing: '0.5px',
            marginBottom: '4px'
          }}
        >
          14:30 PM
        </div>
        {/* Analog Clock Doodle at 2:30 */}
        <ClockDoodle size={72} />
      </div>

      {/* Venue Block */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
        {/* Venue Name: "The Gulmohar Estate" Coral-Red Script */}
        <div
          className="when-venue-name"
          style={{
            fontFamily: "'Caveat', cursive",
            fontSize: '32px',
            fontWeight: 600,
            color: '#D66865',
            letterSpacing: '1px',
            marginBottom: '6px'
          }}
        >
          The Gulmohar Estate
        </div>

        {/* Two-Column Venue Lockup: Barn Sketch (Left) & Address (Right) */}
        <div
          className="venue-lockup flex items-center justify-center gpu-accelerated"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
            width: '100%',
            maxWidth: '300px',
            margin: '0 auto'
          }}
        >
          {/* Left: Barn Sketch */}
          <div className="when-barn-col" style={{ flex: '0 0 auto' }}>
            <OliveBarnSketch width={128} height={82} />
          </div>

          {/* Right: Tilted (-4deg) Coral-Red Address */}
          <div
            className="when-address-col"
            style={{
              transform: 'rotate(-4deg)',
              fontFamily: "'Patrick Hand', 'Caveat', cursive",
              fontSize: '17px',
              lineHeight: '1.25',
              color: '#D66865',
              textAlign: 'left'
            }}
          >
            <div style={{ fontWeight: 600 }}>Gulmohar Lane</div>
            <div>Alibaug, MH 402201</div>
          </div>
        </div>
      </div>

      {/* Bottom Block: CTA Button + Can't wait note */}
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {/* Interactive CTA Button: DIRECTION flanked by sketchbursts */}
        <div
          className="cta-wrapper relative flex items-center justify-center gpu-accelerated"
          style={{
            width: '100%',
            maxWidth: '225px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto',
            position: 'relative'
          }}
        >
          {/* Left Sketchburst */}
          <div className="sketch-burst-el" style={{ position: 'absolute', left: '-20px', top: '50%', transform: 'translateY(-50%)' }}>
            <SketchBurst direction="left" size={20} color="#232323" />
          </div>

          {/* The Hand-Drawn Button */}
          <a
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="doodle-btn"
            id="btn-directions"
            title="Get Directions on Google Maps"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '7px 14px',
              width: '100%',
              borderRadius: '6px'
            }}
          >
            <DoodlePin size={17} color="#232323" />
            <span
              style={{
                fontFamily: "'Amatic SC', 'Patrick Hand', cursive",
                fontSize: '21px',
                fontWeight: 700,
                letterSpacing: '2px',
                color: '#232323'
              }}
            >
              DIRECTION
            </span>
            <DoodleArrow size={17} color="#232323" />
          </a>

          {/* Right Sketchburst */}
          <div className="sketch-burst-el" style={{ position: 'absolute', right: '-20px', top: '50%', transform: 'translateY(-50%)' }}>
            <SketchBurst direction="right" size={20} color="#232323" />
          </div>
        </div>

        {/* Bottom Margin Note: Right-aligned, tilted (-10deg) "CAN'T WAIT TO SEE YOU! ♡" */}
        <div
          className="when-note w-full text-right gpu-accelerated"
          style={{
            width: '100%',
            maxWidth: '235px',
            textAlign: 'right',
            marginTop: '5px',
            paddingRight: '2px'
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              flexDirection: 'column',
              alignItems: 'center',
              transform: 'rotate(-10deg)',
              fontFamily: "'Patrick Hand', 'Amatic SC', cursive",
              fontSize: '11.5px',
              fontWeight: 600,
              color: '#232323',
              letterSpacing: '0.8px',
              lineHeight: '1.05'
            }}
          >
            <span>CAN'T WAIT</span>
            <span>TO SEE YOU!</span>
            <div style={{ marginTop: '1px' }}>
              <DoodleHeart size={10} color="#232323" strokeWidth={2} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

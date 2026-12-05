import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DoodleHeart, DoodleUnderline } from '../../assets/illustrations/Doodles';
import { gsap, resolveScroller, useScrollContext, animateSvgDraw } from '../../utils/gsapSetup';

/**
 * Section 2: Gallery Page with Polaroid Design Carousel
 * Placed immediately after Hero/Home Page.
 * - Polaroid frame with washi tape doodle and handwritten caption
 * - Swipeable & clickable carousel with smooth Framer Motion spring physics
 * - Hand-drawn arrow controls & progress indicator dots
 */
export default function GallerySection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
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

      tl.from('.gallery-header', {
        y: -18,
        opacity: 0,
        rotation: -10,
        duration: 0.7,
      })
        .add(
          animateSvgDraw('.gallery-underline path', { duration: 0.75 }),
          '-=0.45'
        )
        .from(
          '.polaroid-stack-back-1',
          {
            scale: 0.85,
            rotation: 0,
            opacity: 0,
            duration: 0.6,
          },
          '-=0.5'
        )
        .from(
          '.polaroid-stack-back-2',
          {
            scale: 0.85,
            rotation: 0,
            opacity: 0,
            duration: 0.6,
          },
          '-=0.5'
        )
        .from(
          '.polaroid-stage',
          {
            y: 26,
            scale: 0.9,
            opacity: 0,
            duration: 0.75,
            ease: 'back.out(1.3)',
          },
          '-=0.45'
        )
        .from(
          '.carousel-controls, .gallery-hint',
          {
            y: 12,
            opacity: 0,
            stagger: 0.08,
            duration: 0.5,
          },
          '-=0.35'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, [scrollRef, isMobile]);

  const polaroids = [
    {
      img: '/polaroids/moment1.jpg',
      caption: 'Golden hour walks with you ♡',
      date: 'August 2024',
      rotation: -2.5
    },
    {
      img: '/polaroids/moment2.jpg',
      caption: "The easiest 'YES' of my life 💍",
      date: 'December 2024',
      rotation: 2.2
    },
    {
      img: '/polaroids/moment3.jpg',
      caption: 'Sunset whispers & endless laughter ✨',
      date: 'January 2025',
      rotation: -1.8
    },
    {
      img: '/polaroids/moment4.jpg',
      caption: 'To all our tomorrows, cheers! 🥂',
      date: 'February 2025',
      rotation: 2.6
    }
  ];

  const paginate = (newDirection) => {
    setDirection(newDirection);
    setCurrentIndex((prev) => (prev + newDirection + polaroids.length) % polaroids.length);
  };

  const variants = {
    enter: (dir) => ({
      x: dir > 0 ? 160 : -160,
      opacity: 0,
      scale: 0.9,
      rotate: dir > 0 ? 6 : -6
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
      rotate: polaroids[currentIndex].rotation,
      transition: {
        x: { type: 'spring', stiffness: 280, damping: 26 },
        opacity: { duration: 0.3 },
        rotate: { duration: 0.3 }
      }
    },
    exit: (dir) => ({
      zIndex: 0,
      x: dir < 0 ? 160 : -160,
      opacity: 0,
      scale: 0.9,
      rotate: dir < 0 ? 6 : -6,
      transition: {
        x: { type: 'spring', stiffness: 280, damping: 26 },
        opacity: { duration: 0.25 }
      }
    })
  };

  return (
    <section
      ref={sectionRef}
      className="mobile-screen-section gallery-section text-center gpu-accelerated"
    >
      {/* Header Lockup: Tilted (-5deg) "OUR MOMENTS ♡" */}
      <div
        className="gallery-header header-lockup flex flex-col items-center gpu-accelerated"
        style={{
          transform: 'rotate(-5deg)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          marginTop: '6px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <h2
            style={{
              fontFamily: "'Amatic SC', 'Patrick Hand', cursive",
              fontSize: '46px',
              fontWeight: 700,
              lineHeight: '0.92',
              letterSpacing: '3px',
              color: '#232323'
            }}
          >
            OUR MOMENTS
          </h2>
          <DoodleHeart size={22} color="#D66865" strokeWidth={2.4} />
        </div>
        <div className="gallery-underline" style={{ marginTop: '2px' }}>
          <DoodleUnderline width={140} height={10} color="#232323" />
        </div>
      </div>

      {/* Main Polaroid Carousel Stage with Layered Polaroid Stack */}
      <div
        className="polaroid-stage relative flex items-center justify-center gpu-accelerated"
        style={{
          width: '100%',
          maxWidth: '280px',
          height: '350px',
          position: 'relative',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        {/* Layered Background Polaroid Cards for tactile desk-stack depth */}
        <div
          className="polaroid-stack-back-1"
          aria-hidden="true"
          style={{
            position: 'absolute',
            width: '234px',
            height: '290px',
            backgroundColor: '#FAF6EE',
            border: '1px solid rgba(35, 35, 35, 0.1)',
            borderRadius: '2px',
            boxShadow: '0 8px 20px rgba(35, 35, 35, 0.08)',
            transform: 'rotate(-6.5deg) translate(-6px, 4px)',
            pointerEvents: 'none',
            zIndex: 0
          }}
        />
        <div
          className="polaroid-stack-back-2"
          aria-hidden="true"
          style={{
            position: 'absolute',
            width: '234px',
            height: '290px',
            backgroundColor: '#FFFFFF',
            border: '1px solid rgba(35, 35, 35, 0.08)',
            borderRadius: '2px',
            boxShadow: '0 8px 20px rgba(35, 35, 35, 0.08)',
            transform: 'rotate(5deg) translate(6px, 2px)',
            pointerEvents: 'none',
            zIndex: 0
          }}
        />
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.4}
            onDragEnd={(e, { offset, velocity }) => {
              const swipe = Math.abs(offset.x) * velocity.x;
              if (swipe < -100 || offset.x < -60) {
                paginate(1);
              } else if (swipe > 100 || offset.x > 60) {
                paginate(-1);
              }
            }}
            className="polaroid-card cursor-grab active:cursor-grabbing gpu-accelerated"
            style={{
              position: 'absolute',
              width: '240px',
              backgroundColor: '#FFFFFF',
              borderRadius: '2px',
              boxShadow: '0 12px 28px rgba(35, 35, 35, 0.14), 0 3px 8px rgba(0,0,0,0.06)',
              padding: '10px 10px 20px 10px',
              boxSizing: 'border-box',
              border: '1px solid rgba(35, 35, 35, 0.08)'
            }}
          >
            {/* Washi Tape Doodle at Top Center */}
            <div
              style={{
                position: 'absolute',
                top: '-12px',
                left: '50%',
                transform: 'translateX(-50%) rotate(1deg)',
                width: '64px',
                height: '18px',
                backgroundColor: 'rgba(239, 207, 212, 0.75)',
                borderLeft: '2px dashed rgba(214, 104, 101, 0.3)',
                borderRight: '2px dashed rgba(214, 104, 101, 0.3)',
                boxShadow: '0 2px 4px rgba(0,0,0,0.06)',
                zIndex: 10,
                pointerEvents: 'none'
              }}
            />

            {/* Photo Inside Polaroid Frame */}
            <div
              style={{
                width: '100%',
                aspectRatio: '1 / 1',
                overflow: 'hidden',
                backgroundColor: '#EBE4D8',
                position: 'relative'
              }}
            >
              <img
                src={polaroids[currentIndex].img}
                alt={polaroids[currentIndex].caption}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                  pointerEvents: 'none'
                }}
              />
            </div>

            {/* Handwritten Caption on Polaroid Bottom Chin */}
            <div
              style={{
                marginTop: '10px',
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '2px'
              }}
            >
              <span
                style={{
                  fontFamily: "'Caveat', cursive",
                  fontSize: '18px',
                  fontWeight: 600,
                  color: '#232323',
                  lineHeight: '1.2'
                }}
              >
                {polaroids[currentIndex].caption}
              </span>
              <span
                style={{
                  fontFamily: "'Patrick Hand', cursive",
                  fontSize: '12px',
                  color: '#D66865',
                  letterSpacing: '0.5px'
                }}
              >
                {polaroids[currentIndex].date}
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls & Pagination Dock */}
      <div
        className="carousel-controls flex items-center justify-center gap-4 gpu-accelerated"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '16px',
          width: '100%',
          maxWidth: '260px',
          margin: '0 auto',
          marginBottom: '6px'
        }}
      >
        {/* Prev Arrow Button */}
        <button
          type="button"
          onClick={() => paginate(-1)}
          className="doodle-arrow-btn"
          title="Previous photo"
          style={{
            background: 'transparent',
            border: '1.5px solid #232323',
            borderRadius: '50%',
            width: '32px',
            height: '32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            fontFamily: "'Patrick Hand', cursive",
            fontSize: '18px',
            color: '#232323',
            lineHeight: '1',
            padding: 0,
            transition: 'all 0.2s ease'
          }}
        >
          ←
        </button>

        {/* Indicator Dots */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          {polaroids.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setDirection(idx > currentIndex ? 1 : -1);
                setCurrentIndex(idx);
              }}
              style={{
                width: idx === currentIndex ? '20px' : '6px',
                height: '6px',
                borderRadius: '3px',
                backgroundColor: idx === currentIndex ? '#D66865' : 'rgba(35, 35, 35, 0.25)',
                border: 'none',
                outline: 'none',
                cursor: 'pointer',
                padding: 0,
                transition: 'all 0.25s ease'
              }}
            />
          ))}
        </div>

        {/* Next Arrow Button */}
        <button
          type="button"
          onClick={() => paginate(1)}
          className="doodle-arrow-btn"
          title="Next photo"
          style={{
            background: 'transparent',
            border: '1.5px solid #232323',
            borderRadius: '50%',
            width: '32px',
            height: '32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            fontFamily: "'Patrick Hand', cursive",
            fontSize: '18px',
            color: '#232323',
            lineHeight: '1',
            padding: 0,
            transition: 'all 0.2s ease'
          }}
        >
          →
        </button>
      </div>

      {/* Swipe / Tap Hint */}
      <div
        className="gallery-hint"
        style={{
          fontFamily: "'Patrick Hand', cursive",
          fontSize: '11px',
          color: '#D66865',
          opacity: 0.85
        }}
      >
        swipe or tap arrows to flip photos ♡
      </div>
    </section>
  );
}

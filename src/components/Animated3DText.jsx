import React, { useEffect, useRef } from 'react';
import { animate, stagger } from 'animejs';

export default function Animated3DText({ text, className = "" }) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const chars = containerRef.current.querySelectorAll('.char-bounce');
    if (chars.length === 0) return;

    // Run animation once on page load (loop disabled)
    const anim = animate(chars, {
      y: [
        { to: '-2.75rem', ease: 'outExpo', duration: 600 },
        { to: 0, ease: 'outBounce', duration: 800, delay: 100 }
      ],
      rotate: {
        from: '-1turn',
        delay: 0
      },
      delay: stagger(50),
      ease: 'inOutCirc',
      loop: false
    });

    return () => {
      try {
        anim.pause();
      } catch (e) {
        // cleanup safety
      }
    };
  }, [text]);

  const words = text.split(' ');

  return (
    <span ref={containerRef} className={`inline-flex flex-wrap items-center ${className}`}>
      {words.map((word, wIdx) => (
        <span key={wIdx} className="inline-block whitespace-nowrap mr-[0.25em]">
          {word.split('').map((char, cIdx) => (
            <span
              key={cIdx}
              className="char-bounce inline-block relative text-white select-none mr-[0.03em]"
            >
              {char}
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}

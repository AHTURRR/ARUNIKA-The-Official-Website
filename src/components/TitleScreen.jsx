import React, { useCallback, useEffect, useState } from 'react';
import useTypewriter from '../hooks/useTypewriter.js';

export default function TitleScreen({ lines, onFinish, instant }) {
  const [step, setStep] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const isTitle = step >= lines.length;
  const current = isTitle ? '' : lines[step].text;
  const { shown, done, skip } = useTypewriter(current, { speed: 34, instant });

  const finish = useCallback(() => {
    if (leaving) return;
    setLeaving(true);
    setTimeout(onFinish, instant ? 0 : 700);
  }, [leaving, onFinish, instant]);

  const advance = useCallback(() => {
    if (isTitle) return finish();
    if (!done) return skip();
    setStep((s) => s + 1);
  }, [isTitle, done, skip, finish]);

  useEffect(() => {
    function onKey(e) {
      if (e.key === ' ' || e.key === 'Enter' || e.key.toLowerCase() === 'e') {
        e.preventDefault();
        advance();
      } else if (e.key === 'Escape') {
        finish();
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [advance, finish]);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  const image = isTitle ? '/assets/images/stasiun.png' : lines[step].image;

  return (
    <div
      className={`title-screen ${leaving ? 'is-leaving' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Intro ARUNIKA"
      onClick={advance}
    >
      <div className="ts-hint" aria-hidden="true">
        Spasi: lanjut <span>Esc: lewati</span>
      </div>

      <div className="ts-stage">
        <img key={image} src={image} alt="" className="pixel-art ts-art" />
        <div className="ts-vignette" />

        {isTitle ? (
          <div className="ts-logo">
            <span className="ts-kicker">Langit yang Terlupakan</span>
            <img
              src="/assets/images/logo_arunika.png"
              alt="ARUNIKA — The Forgotten Sky"
              className="ts-logo-img pixel-art"
            />
            <h1 className="sr-only">ARUNIKA</h1>
            <span className="ts-press">▶ Tekan Spasi / Klik untuk Mulai</span>
          </div>
        ) : (
          <div className="ts-dialog game-panel">
            <p aria-live="polite">
              {shown}
              {!done && <span className="caret" />}
            </p>
            {done && <span className="ts-next">▼</span>}
          </div>
        )}
      </div>

      <div className="ts-progress" aria-hidden="true">
        {lines.map((_, i) => (
          <span key={i} className={i <= step ? 'is-on' : ''} />
        ))}
      </div>

      <button
        type="button"
        className="ts-skip"
        onClick={(e) => {
          e.stopPropagation();
          finish();
        }}
      >
        Lewati Intro ⏭
      </button>
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { Link } from 'react-router-dom';

/* ─── Hex clip-path: t=0 = tiny center hex │ t=1 = full screen ─── */
const HEX_CLIP = (t) => {
    const cx = 50, cy = 50, r = 30 + t * 170;
    const pts = Array.from({ length: 6 }, (_, i) => {
        const a = (Math.PI / 3) * i - Math.PI / 2;
        return `${(cx + r * Math.cos(a)).toFixed(3)}% ${(cy + r * Math.sin(a)).toFixed(3)}%`;
    });
    return `polygon(${pts.join(', ')})`;
};

/* ══════════════════════════════════════════════════════════════════════
   PORTAL HERO
   Uses the actual reference video (adi-hero.mp4) as the pre-transition
   animation — pixel-perfect match to the target.
   Text ("ADITYA", "77% CAPTURED") overlays on the video.
   Portal fires near the video climax OR on user click.
══════════════════════════════════════════════════════════════════════ */
export default function PortalHero() {
    const videoRef = useRef(null);
    const flashRef = useRef(null);
    const hexMaskRef = useRef(null);
    const preTextRef = useRef(null);
    const hexTRef = useRef({ v: 0 });
    const transitionFiredRef = useRef(false);

    const [phase, setPhase] = useState('pre');      // 'pre' | 'final'
    const [videoReady, setVideoReady] = useState(false);

    /* ── Watch video playback to auto-fire portal at the right moment ──
       The video shows shapes growing then zooming toward camera.
       We fire the portal transition a moment before the video ends.      */
    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        const handleTimeUpdate = () => {
            if (!video.duration || transitionFiredRef.current) return;
            // Fire portal when ~85% of video is done (shapes at peak, about to explode)
            if (video.currentTime >= video.duration * 0.82) {
                firePortal();
            }
        };

        const handleCanPlay = () => setVideoReady(true);
        const handleLoaded = () => setVideoReady(true);

        video.addEventListener('timeupdate', handleTimeUpdate);
        video.addEventListener('canplay', handleCanPlay);
        video.addEventListener('loadeddata', handleLoaded);

        return () => {
            video.removeEventListener('timeupdate', handleTimeUpdate);
            video.removeEventListener('canplay', handleCanPlay);
            video.removeEventListener('loadeddata', handleLoaded);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    /* ── Portal Transition ─────────────────────────────────────────────
       t = 0.0  → video scales to 25×        (0.8s, power4.in)
       t = 0.0  → hex mask snaps visible, clip expands (0.5s)
       t = 0.7  → flash 0→1                 (0.10s)
       t = 0.8  → flash 1→0                 (0.08s)
       t = 0.0  → pre-text fades out        (0.30s)
     ─────────────────────────────────────────────────────────────────── */
    const firePortal = () => {
        if (transitionFiredRef.current) return;
        transitionFiredRef.current = true;

        // Snap hex mask visible right now
        if (hexMaskRef.current) hexMaskRef.current.style.opacity = '1';

        const tl = gsap.timeline({
            onComplete: () => setPhase('final'),
        });

        // Scale the entire pre-section (video + text) to 25×
        tl.to('.ph-pre-wrap', {
            scale: 25,
            duration: 0.8,
            ease: 'power4.in',
            transformOrigin: '50% 50%',
        }, 0);

        // Expand hex clip-path in sync
        tl.to(hexTRef.current, {
            v: 1,
            duration: 0.5,
            ease: 'power4.in',
            onUpdate: () => {
                if (hexMaskRef.current)
                    hexMaskRef.current.style.clipPath = HEX_CLIP(hexTRef.current.v);
            },
        }, 0.2);

        // Lens flare
        tl.to(flashRef.current, { opacity: 1, duration: 0.10, ease: 'none' }, 0.70);
        tl.to(flashRef.current, { opacity: 0, duration: 0.08, ease: 'none' }, 0.80);

        // ADITYA fades
        if (preTextRef.current)
            tl.to(preTextRef.current, { opacity: 0, y: -20, duration: 0.30, ease: 'power2.in' }, 0);
    };

    /* ── JSX ────────────────────────────────────────────────────────── */
    return (
        <div className="relative h-screen w-full overflow-hidden" style={{ background: '#000' }}>

            {/* Solid black bg */}
            <div className="absolute inset-0" style={{ zIndex: 0, background: '#000' }} />

            {/* ── PRE-TRANSITION SECTION ──
          ph-pre-wrap: the element that gets scaled 25× during the portal.
          Contains the video + overlaid text.                              */}
            {phase === 'pre' && (
                <div
                    className="ph-pre-wrap absolute inset-0 cursor-pointer"
                    style={{ zIndex: 10 }}
                    onClick={firePortal}
                >
                    {/* VIDEO — actual reference animation, fullscreen */}
                    <video
                        ref={videoRef}
                        className="absolute inset-0 w-full h-full object-cover"
                        src="/adi-hero.mp4"
                        autoPlay
                        muted
                        playsInline
                        /* no loop — fires portal when near end */
                        style={{
                            opacity: videoReady ? 1 : 0,
                            transition: 'opacity 0.8s ease',
                        }}
                    />

                    {/* Fade-in overlay while video buffers */}
                    {!videoReady && (
                        <div className="absolute inset-0 flex items-center justify-center"
                            style={{ background: '#000' }}>
                            <div className="w-6 h-6 border border-amber-500/40 border-t-amber-500 rounded-full animate-spin" />
                        </div>
                    )}

                    {/* transparent overlay — click to fire portal early.
                        All text (ADITYA, 77% CAPTURED, PORTFOLIO 2024) comes from the video itself. */}
                    <div
                        ref={preTextRef}
                        className="absolute inset-0"
                        style={{ zIndex: 20 }}
                    />
                </div>
            )}

            {/* ── HEX MASK — invisible until portal fires ──
          Starts opacity:0. Snaps to 1 at start of firePortal().
          Clip-path expands from tiny center hex → full screen.
          FinalHero renders inside once phase === 'final'.          */}
            <div
                ref={hexMaskRef}
                className="absolute inset-0"
                style={{
                    zIndex: 15,
                    opacity: 0,
                    clipPath: HEX_CLIP(0),
                    background: '#050505',
                    pointerEvents: phase === 'final' ? 'auto' : 'none',
                }}
            >
                {phase === 'final' && <FinalHero />}
            </div>

            {/* LENS FLARE */}
            <div
                ref={flashRef}
                className="absolute inset-0 pointer-events-none"
                style={{ zIndex: 50, opacity: 0, background: '#fff' }}
            />
        </div>
    );
}

/* ══════════════════════════════════════════════════════════════════════
   FINAL HERO STATE
══════════════════════════════════════════════════════════════════════ */
function FinalHero() {
    const words = ['CRAFTING', 'VISUAL', 'STORIES'];
    return (
        <div className="absolute inset-0 flex flex-col">
            {/* Background video from the same file, now used as atmospheric bg */}
            <div className="absolute inset-0 overflow-hidden">
                <video
                    className="w-full h-full object-cover"
                    src="/adi-hero.mp4"
                    autoPlay muted loop playsInline
                    style={{ opacity: 0.22, filter: 'blur(2px) brightness(0.7)' }}
                />
            </div>
            <div className="absolute inset-0" style={{
                background: 'linear-gradient(to bottom, rgba(0,0,0,.65), rgba(0,0,0,.25) 50%, rgba(0,0,0,.80))',
            }} />

            <div className="relative z-10 flex flex-col items-center justify-center flex-1 px-6 text-center">
                <div style={{
                    color: '#C5A059', opacity: 0, transform: 'translateY(20px)',
                    animation: 'phUp .75s cubic-bezier(.33,1,.68,1) .05s forwards',
                    fontSize: '.6rem', letterSpacing: '.5em', textTransform: 'uppercase',
                    fontWeight: 500, marginBottom: '2rem',
                }}>
                    Visionary Photography &amp; Cinematic Editing
                </div>

                <h1
                    className="flex flex-wrap justify-center font-black tracking-tighter uppercase"
                    style={{ fontSize: 'clamp(2.5rem,9vw,7rem)', lineHeight: .88, gap: '0 1.5rem', marginBottom: '2rem' }}
                >
                    {words.map((word, i) => (
                        <span key={word} style={{ overflow: 'hidden', display: 'inline-block', paddingBottom: '.15em' }}>
                            <span style={{
                                display: 'inline-block', opacity: 0, transform: 'translateY(110%)',
                                animation: `phUp .75s cubic-bezier(.33,1,.68,1) ${.18 + i * .13}s forwards`,
                                color: word === 'VISUAL' ? 'transparent' : '#fff',
                                WebkitTextFillColor: word === 'VISUAL' ? 'transparent' : '#fff',
                                backgroundImage: word === 'VISUAL' ? 'linear-gradient(180deg,#C5A059 0%,#7d6635 100%)' : 'none',
                                WebkitBackgroundClip: word === 'VISUAL' ? 'text' : 'initial',
                                backgroundClip: word === 'VISUAL' ? 'text' : 'initial',
                            }}>
                                {word}
                            </span>
                        </span>
                    ))}
                </h1>

                <p style={{
                    color: 'rgba(255,255,255,.45)', fontSize: 'clamp(.65rem,1.5vw,.9rem)', maxWidth: '36rem',
                    fontWeight: 300, letterSpacing: '.07em', lineHeight: 1.7, marginBottom: '2.5rem',
                    opacity: 0, transform: 'translateY(20px)',
                    animation: 'phUp .75s cubic-bezier(.33,1,.68,1) .57s forwards',
                }}>
                    Aditya Shete — Refined frames and cinematic storytelling curated through a premium lens of creative precision.
                </p>

                <div className="flex flex-col sm:flex-row items-center gap-4" style={{
                    opacity: 0, transform: 'translateY(20px)',
                    animation: 'phUp .75s cubic-bezier(.33,1,.68,1) .70s forwards',
                }}>
                    <Link to="/projects" style={{
                        display: 'inline-flex', alignItems: 'center', gap: '.5rem',
                        padding: '.875rem 2.5rem', fontWeight: 600,
                        fontSize: 'clamp(.6rem,1vw,.7rem)', letterSpacing: '.2em', textTransform: 'uppercase',
                        color: '#000', background: '#C5A059', borderRadius: '2px',
                        boxShadow: '0 10px 30px rgba(0,0,0,.5)',
                        transition: 'transform .2s, box-shadow .2s', textDecoration: 'none',
                    }}
                        onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(197,160,89,.3)'; }}
                        onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,.5)'; }}>
                        View Works
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                        </svg>
                    </Link>

                    <Link to="/contact" style={{
                        display: 'inline-flex', alignItems: 'center', gap: '.5rem',
                        padding: '.875rem 2.5rem', fontWeight: 600,
                        fontSize: 'clamp(.6rem,1vw,.7rem)', letterSpacing: '.2em', textTransform: 'uppercase',
                        color: '#fff', border: '1px solid rgba(255,255,255,.15)', borderRadius: '2px',
                        transition: 'transform .2s, border-color .2s, color .2s', textDecoration: 'none',
                    }}
                        onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.borderColor = '#C5A059'; e.currentTarget.style.color = '#C5A059'; }}
                        onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.borderColor = 'rgba(255,255,255,.15)'; e.currentTarget.style.color = '#fff'; }}>
                        Let&apos;s Talk
                    </Link>
                </div>
            </div>

            <div className="relative z-10 flex flex-col items-center pb-8 gap-2"
                style={{ opacity: 0, animation: 'phUp .75s cubic-bezier(.33,1,.68,1) 1.0s forwards' }}>
                <span style={{ fontSize: '.45rem', letterSpacing: '.6em', textTransform: 'uppercase', color: '#C5A059', opacity: .4 }}>Deep Dive</span>
                <div style={{
                    width: 1, height: 40, overflow: 'hidden', position: 'relative',
                    background: 'linear-gradient(to bottom, rgba(197,160,89,.3), transparent)'
                }}>
                    <div style={{
                        position: 'absolute', top: 0, left: 0, width: '100%', height: '33%',
                        background: '#C5A059', animation: 'phScan 2.5s ease-in-out infinite'
                    }} />
                </div>
            </div>

            <style>{`
        @keyframes phUp   { to { opacity:1; transform:translateY(0); } }
        @keyframes phScan { 0%{transform:translateY(-100%)} 100%{transform:translateY(400%)} }
      `}</style>
        </div>
    );
}

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties, RefObject, TouchEvent } from "react";
import { birthdayExperience, type CelebrationImage } from "./data/birthday";

const photos: CelebrationImage[] = [
  birthdayExperience.photos.hero,
  birthdayExperience.photos.editorial,
  birthdayExperience.photos.memory,
  ...birthdayExperience.photos.gallery,
];

function useReveal() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || !("IntersectionObserver" in window)) {
      element?.classList.add("is-visible");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return ref;
}

function PetalField({ count = 22, className = "" }: { count?: number; className?: string }) {
  return (
    <div className={`petal-field ${className}`} aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <i
          key={index}
          style={{
            "--i": index,
            "--delay": `${index * -0.71}s`,
            "--duration": `${9 + (index % 6) * 1.1}s`,
            "--drift": `${(index % 2 ? 1 : -1) * (26 + (index % 4) * 13)}px`,
            "--left": `${(index * 4.3 + 2) % 100}%`,
            "--rotation": `${index * 43}deg`,
          } as CSSProperties}
        />
      ))}
    </div>
  );
}

function Bloom({ className = "", tone = "rose" }: { className?: string; tone?: "rose" | "ivory" | "blush" }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const petalId = `bloom-${uid}-${tone}`;
  const heartId = `bloom-heart-${uid}-${tone}`;
  return (
    <svg className={`bloom ${className}`} viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <radialGradient id={petalId} cx="35%" cy="28%" r="78%">
          <stop offset="0" stopColor={tone === "ivory" ? "#fffdf1" : tone === "blush" ? "#ffd4cf" : "#ffc5bf"} />
          <stop offset="0.62" stopColor={tone === "ivory" ? "#e8d8c0" : tone === "blush" ? "#d88a8a" : "#a64d58"} />
          <stop offset="1" stopColor={tone === "ivory" ? "#b99a73" : tone === "blush" ? "#98535e" : "#682f3c"} />
        </radialGradient>
        <radialGradient id={heartId} cx="35%" cy="25%">
          <stop stopColor="#ffe5a8" />
          <stop offset="1" stopColor="#b78239" />
        </radialGradient>
      </defs>
      {Array.from({ length: 8 }, (_, index) => (
        <ellipse
          key={index}
          cx="50"
          cy="29"
          rx="10.5"
          ry="22"
          transform={`rotate(${index * 45} 50 50)`}
          fill={`url(#${petalId})`}
          stroke="rgba(255,245,221,.55)"
          strokeWidth="1.2"
        />
      ))}
      <circle cx="50" cy="50" r="12" fill={`url(#${heartId})`} />
      <circle cx="46" cy="46" r="2" fill="#fff5d6" opacity=".8" />
    </svg>
  );
}

function Balloon({
  id,
  tone,
  className = "",
}: {
  id: string;
  tone: "blush" | "champagne" | "pearl" | "confetti";
  className?: string;
}) {
  const safeId = id.replace(/[^a-zA-Z0-9_-]/g, "-");
  const fillId = `balloon-fill-${safeId}`;
  const clipId = `balloon-clip-${safeId}`;
  const palette = {
    blush: ["#ffe9e6", "#df8f91", "#a95564"],
    champagne: ["#fff2ca", "#d4a954", "#91602d"],
    pearl: ["#fffef8", "#e9d8c7", "#aa917d"],
    confetti: ["#ffffff", "#e9c8bd", "#a17d75"],
  }[tone];

  return (
    <svg className={`balloon ${className}`} viewBox="0 0 120 190" aria-hidden="true">
      <defs>
        <radialGradient id={fillId} cx="31%" cy="23%" r="78%">
          <stop offset="0" stopColor={palette[0]} />
          <stop offset=".42" stopColor={palette[1]} />
          <stop offset="1" stopColor={palette[2]} />
        </radialGradient>
        <clipPath id={clipId}>
          <path d="M60 9C84 9 103 29 103 56c0 28-18 51-43 72C35 107 17 84 17 56 17 29 36 9 60 9Z" />
        </clipPath>
      </defs>
      <path className="balloon-string" d="M60 126c-9 15 13 20 2 37-8 11 4 16 1 22" />
      <path d="M60 9C84 9 103 29 103 56c0 28-18 51-43 72C35 107 17 84 17 56 17 29 36 9 60 9Z" fill={`url(#${fillId})`} stroke="rgba(255,255,255,.56)" strokeWidth="1.5" />
      {tone === "confetti" && (
        <g clipPath={`url(#${clipId})`} opacity=".9">
          <path d="m35 44 6 3-4 8-6-3Zm32-13 7 5-5 7-7-5Zm17 37 7 3-4 8-7-3Zm-41 17 7-3 4 8-7 3Zm34-10 6 5-6 6-6-5Zm-28-26 5 5-6 6-5-5Z" fill="#c99a42" />
          <circle cx="44" cy="30" r="2.5" fill="#d8999c" />
          <circle cx="79" cy="49" r="2" fill="#fff1c6" />
          <circle cx="56" cy="73" r="2.5" fill="#bd7a7f" />
          <circle cx="35" cy="68" r="1.8" fill="#d8b75f" />
          <circle cx="79" cy="96" r="2" fill="#f7ead8" />
        </g>
      )}
      <path d="M35 26c7-10 17-14 26-12" fill="none" stroke="rgba(255,255,255,.87)" strokeLinecap="round" strokeWidth="5" opacity=".76" />
      <ellipse cx="35" cy="48" rx="5" ry="16" transform="rotate(17 35 48)" fill="rgba(255,255,255,.34)" />
      <ellipse cx="80" cy="72" rx="3" ry="9" transform="rotate(22 80 72)" fill="rgba(255,255,255,.17)" />
      <path d="m56 124 4 7 4-7Z" fill={palette[2]} stroke="rgba(255,255,255,.4)" strokeWidth="1" />
    </svg>
  );
}

function BalloonCluster({ id, className = "" }: { id: string; className?: string }) {
  return (
    <div className={`balloon-cluster ${className}`} aria-hidden="true">
      <Balloon id={`${id}-champagne`} tone="champagne" className="balloon-one" />
      <Balloon id={`${id}-blush`} tone="blush" className="balloon-two" />
      <Balloon id={`${id}-pearl`} tone="pearl" className="balloon-three" />
      <Balloon id={`${id}-confetti`} tone="confetti" className="balloon-four" />
    </div>
  );
}

function FloralArch({ className = "" }: { className?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const goldId = `arch-gold-${uid}`;
  const leafId = `arch-leaf-${uid}`;
  return (
    <div className={`floral-arch ${className}`} aria-hidden="true">
      <svg className="floral-arch-art" viewBox="0 0 420 560" preserveAspectRatio="none">
        <defs>
          <linearGradient id={goldId} x1="0" x2="1" y1="0" y2="1">
            <stop stopColor="#fff0c7" />
            <stop offset=".5" stopColor="#b9853b" />
            <stop offset="1" stopColor="#f9df9f" />
          </linearGradient>
          <linearGradient id={leafId} x1="0" x2="1" y1="0" y2="1">
            <stop stopColor="#aeb89b" />
            <stop offset="1" stopColor="#6e7a63" />
          </linearGradient>
        </defs>
        <path d="M36 548V230a174 174 0 0 1 348 0v318" fill="none" stroke={`url(#${goldId})`} strokeWidth="3" opacity=".86" />
        <path d="M51 548V236a159 159 0 0 1 318 0v312" fill="none" stroke="#e9ce94" strokeWidth="1" strokeDasharray="2 7" opacity=".74" />
        <path d="M45 521c18-54 23-101 13-150m0 3c18-25 36-37 55-41m-61 75c-17-18-31-24-45-22m44 23c17-8 34-9 52-4M376 522c-18-55-22-104-12-151m0 3c-18-25-36-37-55-41m61 75c17-18 31-24 45-22m-44 23c-17-8-34-9-52-4M116 116c28 13 48 34 59 64m-59-64c-1 26-12 45-32 56m221-56c-28 13-48 34-59 64m59-64c1 26 12 45 32 56" fill="none" stroke={`url(#${leafId})`} strokeWidth="4" strokeLinecap="round" />
        {["M95 148q-29-20-36-7q10 28 36 7", "M127 171q-26-16-35-2q13 24 35 2", "M337 148q29-20 36-7q-10 28-36 7", "M305 171q26-16 35-2q-13 24-35 2", "M111 447q-26-18-34-4q12 27 34 4", "M309 447q26-18 34-4q-12 27-34 4"].map((path, index) => <path key={index} d={path} fill={`url(#${leafId})`} stroke="#b5bb91" strokeWidth="1" />)}
        <circle cx="118" cy="101" r="3" fill="#f8dda3" />
        <circle cx="302" cy="101" r="3" fill="#f8dda3" />
        <circle cx="39" cy="371" r="3" fill="#f8dda3" />
        <circle cx="381" cy="371" r="3" fill="#f8dda3" />
      </svg>
      <Bloom className="arch-bloom arch-bloom-a" tone="blush" />
      <Bloom className="arch-bloom arch-bloom-b" tone="ivory" />
      <Bloom className="arch-bloom arch-bloom-c" tone="rose" />
      <Bloom className="arch-bloom arch-bloom-d" tone="blush" />
    </div>
  );
}

function StringLights() {
  return (
    <svg className="string-lights" viewBox="0 0 1200 160" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 14c200 105 360-55 600 23s400-69 600 12" />
      {Array.from({ length: 19 }, (_, index) => {
        const x = 28 + index * 63;
        const y = 37 + Math.sin(index * 0.72) * 32;
        return <g key={index} transform={`translate(${x} ${y})`}><path d="M0-5v16" /><circle cy="20" r="5" /></g>;
      })}
    </svg>
  );
}

function Intro({ onEnter, onStartMusic }: { onEnter: () => void; onStartMusic: () => void }) {
  const [opening, setOpening] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const enter = () => {
    if (opening) return;
    onStartMusic();
    setOpening(true);
    timer.current = window.setTimeout(onEnter, 850);
  };
  const skip = () => {
    window.clearTimeout(timer.current);
    onStartMusic();
    onEnter();
  };

  return (
    <section className={`intro-screen${opening ? " is-opening" : ""}`} aria-label="Birthday surprise introduction">
      <div className="intro-frame" aria-hidden="true" />
      <div className="intro-glow" aria-hidden="true" />
      <StringLights />
      <FloralArch className="intro-arch" />
      <BalloonCluster id="intro-left" className="intro-balloons intro-balloons-left" />
      <BalloonCluster id="intro-right" className="intro-balloons intro-balloons-right" />
      <PetalField count={24} className="intro-petals" />
      <button className="intro-skip" type="button" onClick={skip}>Skip intro <span aria-hidden="true">↗</span></button>
      <div className="intro-content">
        <p className="eyebrow intro-eyebrow"><span /> A LITTLE SOMETHING, MADE WITH LOVE <span /></p>
        <h1>{birthdayExperience.introTitle.first}<br /><em>{birthdayExperience.introTitle.second}</em></h1>
        <p className="intro-copy">A moment just for you, {birthdayExperience.recipientName}.</p>
        <p className="intro-hindi">आज का हर पल, सिर्फ़ आपके नाम।</p>
        <div className="envelope-scene" aria-hidden="true">
          <div className="envelope-shadow" />
          <div className="envelope">
            <div className="envelope-letter"><span>for you</span><b>with love</b></div>
            <div className="envelope-back" />
            <div className="envelope-flap" />
            <div className="envelope-front" />
            <div className="envelope-seal">K</div>
          </div>
        </div>
        <button className="open-surprise" type="button" onClick={enter} disabled={opening}>
          <span>{opening ? "With love..." : "Open Your Surprise"}</span><span className="button-arrow" aria-hidden="true">↗</span>
        </button>
        <p className="intro-footnote">एक ख़ूबसूरत दिन, एक बहुत ख़ास इंसान के लिए</p>
      </div>
      <div className="intro-signature" aria-hidden="true">A DAY TO REMEMBER · MADE JUST FOR YOU</div>
    </section>
  );
}

function SiteNav() {
  return (
    <header className="site-nav">
      <a className="wordmark" href="#home" aria-label="Back to birthday greeting"><span className="wordmark-mark">K</span><span>FOR KAJAL JI <i>✦</i></span></a>
      <nav aria-label="Main navigation"><a href="#memories">Her story</a><a href="#gallery">Memories</a><a href="#letter">A little note</a><a className="nav-cta" href="#finale">The celebration <span aria-hidden="true">↗</span></a></nav>
    </header>
  );
}

function PhotoFrame({ image, className = "", priority = false }: { image: CelebrationImage; className?: string; priority?: boolean }) {
  return (
    <figure className={`photo-frame ${className}`}>
      <div className="photo-frame-mat">
        <img
          src={image.src}
          width={image.width}
          height={image.height}
          alt={image.alt}
          fetchPriority={priority ? "high" : undefined}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
        />
      </div>
      <figcaption><span>{image.caption}</span><i aria-hidden="true">✦</i></figcaption>
    </figure>
  );
}

function Hero() {
  const ref = useReveal();
  const image = birthdayExperience.photos.hero;
  return (
    <section className="hero section-shell" id="home" ref={ref}>
      <div className="hero-stage-mark" aria-hidden="true"><span>✦</span> A CELEBRATION OF YOU <span>✦</span></div>
      <BalloonCluster id="hero" className="hero-balloons" />
      <FloralArch className="hero-arch" />
      <div className="hero-copy reveal-item">
        <p className="eyebrow"><span className="eyebrow-line" /> TODAY, WE CELEBRATE YOU</p>
        <p className="hero-kicker">With all the love in the world,</p>
        <h1 className="hero-title"><span>Happy</span><span className="hero-title-second">Birthday<span className="hero-period">.</span></span></h1>
        <div className="hero-name">{birthdayExperience.recipientName}<span className="hero-name-flourish">✦</span></div>
        <p className="hero-message">May your day be filled with little joys, lovely surprises, and the warmth you bring to everyone around you.</p>
        <p className="hero-hindi">आपकी मुस्कान यूँ ही सबके दिल रोशन करती रहे।</p>
        <a className="text-link" href="#portrait">Come into your story <span aria-hidden="true">↓</span></a>
      </div>
      <div className="hero-art reveal-item">
        <div className="hero-art-halo" aria-hidden="true" />
        <Bloom className="hero-bloom hero-bloom-a" tone="ivory" />
        <Bloom className="hero-bloom hero-bloom-b" tone="rose" />
        <PhotoFrame image={image} className="hero-photo" priority />
        <div className="hero-photo-seal" aria-hidden="true">K</div>
        <div className="hero-side-note"><span>01</span><i /> WITH LOVE, ALWAYS</div>
      </div>
      <div className="hero-bottom-note" aria-hidden="true"><span>A DAY TO CELEBRATE YOU</span><i /><span>SCROLL TO FEEL THE LOVE</span></div>
    </section>
  );
}

function EditorialPortrait() {
  const ref = useReveal();
  const image = birthdayExperience.photos.editorial;
  return (
    <section className="editorial-section section-shell" id="portrait" ref={ref}>
      <div className="editorial-ornament" aria-hidden="true"><span>01</span><i /></div>
      <div className="editorial-frame reveal-item">
        <span className="editorial-frame-corner corner-one" /><span className="editorial-frame-corner corner-two" />
        <PhotoFrame image={image} className="editorial-photo" />
        <div className="editorial-pearl-line" aria-hidden="true">{Array.from({ length: 9 }, (_, index) => <i key={index} />)}</div>
      </div>
      <div className="editorial-copy reveal-item">
        <p className="eyebrow"><span className="eyebrow-line" /> THE LIGHT YOU BRING</p>
        <p className="editorial-index">A BEAUTIFUL PRESENCE · {birthdayExperience.recipientName.toUpperCase()}</p>
        <h2>{birthdayExperience.editorialHeading}</h2>
        <div className="editorial-rule"><i /></div>
        <p>{birthdayExperience.editorialMessage}</p>
        <p className="editorial-hindi">आपकी मुस्कुराहट यूँ ही बनी रहे।</p>
        <span className="editorial-signature">with love, always <b>♥</b></span>
      </div>
      <div className="editorial-floating-bloom" aria-hidden="true"><Bloom tone="blush" /></div>
    </section>
  );
}

function MemorySection() {
  const ref = useReveal();
  const image = birthdayExperience.photos.memory;
  return (
    <section className="memory-section" id="memories" ref={ref}>
      <div className="memory-backdrop" aria-hidden="true"><span /><span /></div>
      <PetalField count={16} className="memory-petals" />
      <div className="memory-inner section-shell">
        <div className="memory-copy reveal-item">
          <p className="eyebrow"><span className="eyebrow-line" /> A MEMORY, HELD CLOSE</p>
          <p className="memory-index">03 <span>/</span> A PAGE IN YOUR STORY</p>
          <h2>{birthdayExperience.memoryHeading}</h2>
          <p className="memory-message">{birthdayExperience.memoryMessage}</p>
          <p className="memory-hindi">हर खूबसूरत पल, दिल के और करीब।</p>
          <div className="memory-quote"><span>“</span><i>May the loveliness of this moment stay with you.</i></div>
        </div>
        <div className="memory-photo-wrap reveal-item">
          <div className="memory-photo-halo" aria-hidden="true" />
          <PhotoFrame image={image} className="memory-photo" />
          <div className="memory-photo-note"><span>WITH EVERY WISH</span><strong>♥</strong><span>FOR YOU</span></div>
        </div>
      </div>
      <div className="memory-bottom-ornament" aria-hidden="true"><i /><span>MADE OF LITTLE MOMENTS</span><i /></div>
    </section>
  );
}

function Gallery({ onSelect }: { onSelect: (index: number) => void }) {
  const ref = useReveal();
  const photoCount = String(photos.length).padStart(2, "0");
  return (
    <section className="gallery-section section-shell" id="gallery" ref={ref}>
      <div className="gallery-heading reveal-item">
        <div><p className="eyebrow"><span className="eyebrow-line" /> A LITTLE ALBUM OF LOVE</p><h2>Little moments,<br /><em>much love.</em></h2></div>
        <div className="gallery-intro"><span className="gallery-count">{photoCount} <i>—</i> {photoCount}</span><p>{birthdayExperience.galleryMessage}</p><p className="gallery-hindi">हर तस्वीर में, एक प्यारी सी याद।</p></div>
      </div>
      <div className="gallery-grid reveal-item">
        {photos.map((image, index) => (
          <button key={image.src} className={`gallery-tile tile-${index + 1}`} type="button" onClick={() => onSelect(index)} aria-label={`Open photograph ${index + 1}: ${image.caption}`}>
            <span className="tile-image-wrap"><img src={image.src} width={image.width} height={image.height} alt={image.alt} loading="lazy" decoding="async" /><span className="tile-open" aria-hidden="true">↗</span><span className="tile-image-number">{String(index + 1).padStart(2, "0")}</span></span>
            <span className="tile-caption"><span className="tile-title">{image.caption}</span><i aria-hidden="true">✦</i></span>
          </button>
        ))}
      </div>
      <div className="gallery-footnote"><span>THE KAJAL JI COLLECTION</span><i /><span>OPEN A PHOTO TO LOOK CLOSER</span></div>
    </section>
  );
}

function Lightbox({ selectedIndex, onClose, onSelect }: { selectedIndex: number | null; onClose: () => void; onSelect: (index: number) => void }) {
  const [slideshow, setSlideshow] = useState(false);
  const touchStart = useRef<number | null>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const active = selectedIndex !== null;
  const currentImage = active ? photos[selectedIndex] : null;

  const move = useCallback((direction: number) => {
    if (selectedIndex === null) return;
    onSelect((selectedIndex + direction + photos.length) % photos.length);
  }, [onSelect, selectedIndex]);

  useEffect(() => {
    if (!active) { setSlideshow(false); return; }
    closeButton.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") move(1);
      if (event.key === "ArrowLeft") move(-1);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => { document.body.style.overflow = previousOverflow; window.removeEventListener("keydown", handleKeyDown); };
  }, [active, move, onClose]);

  useEffect(() => {
    if (!active || !slideshow) return;
    const interval = window.setInterval(() => move(1), 3800);
    return () => window.clearInterval(interval);
  }, [active, move, slideshow]);

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => { touchStart.current = event.changedTouches[0]?.clientX ?? null; };
  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStart.current === null) return;
    const distance = event.changedTouches[0].clientX - touchStart.current;
    if (Math.abs(distance) > 48) move(distance < 0 ? 1 : -1);
    touchStart.current = null;
  };
  if (selectedIndex === null || !currentImage) return null;

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label="Celebration photo viewer" onClick={(event) => { if (event.target === event.currentTarget) onClose(); }} onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
      <button className="lightbox-close" type="button" onClick={onClose} ref={closeButton} aria-label="Close photo viewer">×</button>
      <button className="lightbox-arrow previous" type="button" onClick={() => move(-1)} aria-label="Previous photo">←</button>
      <div className="lightbox-content">
        <div className="lightbox-art"><img key={currentImage.src} src={currentImage.src} width={currentImage.width} height={currentImage.height} alt={currentImage.alt} /></div>
        <div className="lightbox-meta"><div><p className="eyebrow">A LITTLE MOMENT · {String(selectedIndex + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}</p><h2>{currentImage.caption}</h2><p>{currentImage.note}</p></div><div className="lightbox-tools"><button type="button" className="slideshow-button" onClick={() => setSlideshow((value) => !value)}>{slideshow ? "Pause slideshow" : "Play slideshow"}</button><span className="lightbox-hint">Swipe or use ← →</span></div></div>
      </div>
      <button className="lightbox-arrow next" type="button" onClick={() => move(1)} aria-label="Next photo">→</button>
    </div>
  );
}

function CakeIllustration() {
  const basePearls = Array.from({ length: 17 }, (_, index) => 63 + index * 23.4);
  const middlePearls = Array.from({ length: 13 }, (_, index) => 111 + index * 23.2);
  const upperPearls = Array.from({ length: 9 }, (_, index) => 153 + index * 24.2);
  return (
    <svg className="cake-illustration" viewBox="0 0 520 550" role="img" aria-label="An illustrated three-tier ivory birthday cake with blush roses, gold piping, pearls and five glowing candles">
      <defs>
        <linearGradient id="cake-cream" x1="0" x2="1" y1="0" y2=".2"><stop stopColor="#fff9e9" /><stop offset=".28" stopColor="#f4e8cf" /><stop offset=".68" stopColor="#fff8e9" /><stop offset="1" stopColor="#d9c19d" /></linearGradient>
        <linearGradient id="cake-side" x1="0" x2="1"><stop stopColor="#d5b98d" /><stop offset=".2" stopColor="#fff9eb" /><stop offset=".8" stopColor="#f4e7cf" /><stop offset="1" stopColor="#c6a77c" /></linearGradient>
        <linearGradient id="cake-gold" x1="0" x2="1"><stop stopColor="#9a682b" /><stop offset=".18" stopColor="#f8df9b" /><stop offset=".5" stopColor="#bb8740" /><stop offset=".76" stopColor="#fff0be" /><stop offset="1" stopColor="#a26c31" /></linearGradient>
        <linearGradient id="cake-blush" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#f4c5b8" /><stop offset=".56" stopColor="#d98488" /><stop offset="1" stopColor="#9e4e5e" /></linearGradient>
        <radialGradient id="cake-flame"><stop stopColor="#fffbe5" /><stop offset=".32" stopColor="#ffe280" /><stop offset="1" stopColor="#e99639" /></radialGradient>
        <filter id="cake-shadow" x="-30%" y="-30%" width="160%" height="190%"><feGaussianBlur stdDeviation="12" /></filter>
        <filter id="candle-glow" x="-120%" y="-100%" width="340%" height="330%"><feGaussianBlur stdDeviation="9" /></filter>
      </defs>
      <ellipse cx="260" cy="504" rx="204" ry="23" fill="#39231e" opacity=".24" filter="url(#cake-shadow)" />
      <g className="cake-stand-art"><path d="M205 445h110l-11 31c-2 7 10 10 23 18H193c13-8 25-11 23-18Z" fill="url(#cake-gold)" stroke="#987344" strokeWidth="2" /><ellipse cx="260" cy="493" rx="105" ry="19" fill="url(#cake-cream)" stroke="url(#cake-gold)" strokeWidth="4" /><ellipse cx="260" cy="489" rx="82" ry="9" fill="none" stroke="#fffdf4" strokeWidth="2" opacity=".9" /><path d="M147 491q113 26 226 0" fill="none" stroke="#986d3e" strokeWidth="2" opacity=".62" /></g>
      <g className="cake-tier-art tier-lower">
        <path d="M54 342c0-16 92-30 206-30s206 14 206 30v83c0 17-92 31-206 31S54 442 54 425Z" fill="url(#cake-side)" stroke="#b79668" strokeWidth="2" />
        <ellipse cx="260" cy="342" rx="206" ry="31" fill="url(#cake-cream)" stroke="#d2b888" strokeWidth="2" />
        <path d="M55 342c0 16 92 28 205 28s205-12 205-28" fill="none" stroke="#fffdf5" strokeWidth="3" opacity=".86" />
        <path d="M55 414q13 16 26 0t26 0t26 0t26 0t26 0t26 0t26 0t26 0t26 0t26 0t26 0t26 0t26 0t26 0t26 0t26 0t26 0" fill="none" stroke="#fff9e9" strokeWidth="8" strokeLinecap="round" />
        <path d="M57 425c90 24 315 24 406 0" fill="none" stroke="url(#cake-gold)" strokeWidth="5" />
        {basePearls.map((x, index) => <circle key={index} cx={x} cy={423} r="4.1" fill="#fff6dd" stroke="#bc9253" strokeWidth="1.3" />)}
        <path d="M78 351q9 18 18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0" fill="none" stroke="#d58a88" strokeWidth="2" opacity=".82" />
      </g>
      <g className="cake-tier-art tier-middle">
        <path d="M94 257c0-14 74-26 166-26s166 12 166 26v66c0 14-74 25-166 25S94 337 94 323Z" fill="url(#cake-side)" stroke="#b79668" strokeWidth="2" />
        <ellipse cx="260" cy="257" rx="166" ry="26" fill="url(#cake-cream)" stroke="#d2b888" strokeWidth="2" />
        <path d="M96 256c0 14 74 24 164 24s164-10 164-24" fill="none" stroke="#fffdf5" strokeWidth="3" />
        <path d="M96 316q12 15 24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0" fill="none" stroke="#fff9e9" strokeWidth="7" strokeLinecap="round" />
        <path d="M96 325c72 20 256 20 328 0" fill="none" stroke="url(#cake-gold)" strokeWidth="4" />
        {middlePearls.map((x, index) => <circle key={index} cx={x} cy={323} r="3.5" fill="#fff6dd" stroke="#bd965d" strokeWidth="1" />)}
        <path d="M111 267q8 15 16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0" fill="none" stroke="#d58a88" strokeWidth="2" opacity=".84" />
      </g>
      <g className="cake-tier-art tier-upper">
        <path d="M137 172c0-11 55-21 123-21s123 10 123 21v64c0 12-55 21-123 21s-123-9-123-21Z" fill="url(#cake-side)" stroke="#b79668" strokeWidth="2" />
        <ellipse cx="260" cy="172" rx="123" ry="21" fill="url(#cake-cream)" stroke="#d2b888" strokeWidth="2" />
        <path d="M139 171c0 12 54 20 121 20s121-8 121-20" fill="none" stroke="#fffdf5" strokeWidth="3" />
        <path d="M139 229q10 13 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0" fill="none" stroke="#fff9e9" strokeWidth="6" strokeLinecap="round" />
        <path d="M138 236c54 15 190 15 244 0" fill="none" stroke="url(#cake-gold)" strokeWidth="4" />
        {upperPearls.map((x, index) => <circle key={index} cx={x} cy={235} r="3" fill="#fff6dd" stroke="#bd965d" strokeWidth="1" />)}
        <path d="M157 181q7 13 14 0t14 0t14 0t14 0t14 0t14 0t14 0t14 0t14 0t14 0t14 0t14 0t14 0t14 0" fill="none" stroke="#d58a88" strokeWidth="2" opacity=".85" />
      </g>
      <g className="cake-flowers">
        <g transform="translate(91 322) scale(.57)"><FlowerCake /></g>
        <g transform="translate(206 312) scale(.62)"><FlowerCake /></g>
        <g transform="translate(323 322) scale(.57)"><FlowerCake /></g>
        <g transform="translate(143 244) scale(.48)"><FlowerCake /></g>
        <g transform="translate(273 244) scale(.52)"><FlowerCake /></g>
        <path d="M91 337q26-28 43-8m-19 24q25-26 48-14m159-2q18-22 43-9m-26 29q19-24 43-18m-208-96q17-21 35-11m101 6q21-15 36-5" fill="none" stroke="#637357" strokeWidth="3" strokeLinecap="round" />
      </g>
      <g className="cake-candles-art">
        {[198, 229, 260, 291, 322].map((x, index) => (
          <g key={x} className={`cake-candle candle-${index + 1}`}>
            <ellipse cx={x} cy="143" rx="13" ry="18" fill="#f8bc63" opacity=".35" filter="url(#candle-glow)" />
            <path d={`M${x - 6} 167v-47q6-5 12 0v47Z`} fill={index % 2 === 0 ? "#fff2d9" : "#e6c2bd"} stroke="#b88965" strokeWidth="1.5" />
            <path d={`M${x - 5} 151l10-7m-10-13 10-7`} stroke="url(#cake-gold)" strokeWidth="2" />
            <path className="candle-flame" d={`M${x} 119c-12-12-3-27 1-35 2 8 14 15 3 32Z`} fill="url(#cake-flame)" stroke="#fff1ba" strokeWidth="1" />
            <path className="candle-inner-flame" d={`M${x + 1} 115c-4-5-1-10 1-14 2 5 5 8 0 14Z`} fill="#fffde4" />
            <path className="candle-smoke" d={`M${x} 81c-8-7 7-10 0-17s5-9 0-15`} />
          </g>
        ))}
      </g>
      <g className="cake-topper-art">
        <path d="M218 85h84l-9 28h-66Z" fill="url(#cake-gold)" stroke="#936531" strokeWidth="2" />
        <path d="M228 85V61m64 24V61" stroke="#dfbd75" strokeWidth="2" />
        <path d="M224 62q36-35 72 0" fill="#f8edcf" stroke="url(#cake-gold)" strokeWidth="3" />
        <text x="260" y="54" textAnchor="middle" fill="#83572e" fontFamily="Georgia,serif" fontSize="12" fontStyle="italic">Kajal Ji</text>
        <path d="m198 72 4 8 9 1-7 5 2 9-8-5-8 5 2-9-7-5 9-1Zm124 0 4 8 9 1-7 5 2 9-8-5-8 5 2-9-7-5 9-1Z" fill="#e7c778" />
      </g>
    </svg>
  );
}

function FlowerCake() {
  return <><ellipse cx="50" cy="30" rx="10" ry="22" fill="url(#cake-blush)" />{[45, 90, 135, 180, 225, 270, 315].map((angle) => <ellipse key={angle} cx="50" cy="30" rx="10" ry="22" transform={`rotate(${angle} 50 50)`} fill="url(#cake-blush)" stroke="#fff0df" strokeWidth="1.5" />)}<circle cx="50" cy="50" r="10" fill="url(#cake-gold)" /><circle cx="47" cy="47" r="2" fill="#fff5cc" /></>;
}

function Confetti() {
  return <div className="confetti" aria-hidden="true">{Array.from({ length: 32 }, (_, index) => <i key={index} style={{ "--i": index, "--delay": `${index * -0.23}s`, "--duration": `${4 + (index % 8) * 0.36}s`, "--drift": `${(index % 3 - 1) * 58}px`, "--confetti-hue": 10 + index * 9, "--left": `${(index * 3.2 + 1) % 100}%`, "--rotation": `${index * 19}deg` } as CSSProperties} />)}</div>;
}

function GoldenSparkles() {
  return (
    <div className="wish-sparkles" aria-hidden="true">
      {Array.from({ length: 28 }, (_, index) => (
        <i
          key={index}
          style={{
            "--left": `${50 + Math.sin(index * 2.4) * (18 + (index % 4) * 6)}%`,
            "--top": `${44 + Math.cos(index * 1.8) * (10 + (index % 3) * 9)}%`,
            "--delay": `${(index % 8) * 45}ms`,
            "--drift-x": `${Math.sin(index * 2.2) * 54}px`,
            "--drift-y": `${-42 - (index % 5) * 15}px`,
          } as CSSProperties}
        />
      ))}
    </div>
  );
}

function GiftBoxes() {
  return <div className="gift-cluster" aria-hidden="true"><div className="gift gift-large"><i /><b /></div><div className="gift gift-small"><i /><b /></div><div className="gift gift-pearl"><i /><b /></div></div>;
}

function Finale() {
  const ref = useReveal();
  const [wishMade, setWishMade] = useState(false);
  const [celebrationContinued, setCelebrationContinued] = useState(false);
  const image = birthdayExperience.photos.editorial;
  return (
    <section className={`finale section-shell${wishMade ? " wish-made" : ""}${celebrationContinued ? " celebration-continued" : ""}`} id="finale" ref={ref}>
      <div className="finale-lights" aria-hidden="true"><StringLights /></div>
      <div className="finale-backdrop-arch" aria-hidden="true" />
      <BalloonCluster id="finale" className="finale-balloons" />
      <PetalField count={26} className="finale-petals" />
      <Confetti />
      <div className="finale-heading reveal-item"><p className="eyebrow"><span className="eyebrow-line" /> THIS MOMENT IS YOURS</p><h2>Happy Birthday,<br /><em>Kajal Ji.</em></h2><p className="finale-subtitle">आज का जश्न, आपकी ख़ुशी के नाम।</p></div>
      <div className="finale-stage reveal-item">
        <div className="finale-photo-wrap"><div className="finale-photo-glow" aria-hidden="true" /><PhotoFrame image={image} className="finale-photo" /><div className="finale-photo-ribbon">THE DAY WE CELEBRATE YOU</div></div>
        <div className="cake-stage">
          <div className="cake-stage-glow" aria-hidden="true" />
          <div className="cake-frame"><span className="cake-frame-corner" /><CakeIllustration /></div>
          {wishMade && <GoldenSparkles />}
          <p className="cake-caption"><span>HAPPY BIRTHDAY</span><b>KAJAL JI</b></p>
          <GiftBoxes />
        </div>
      </div>
      <div className="finale-copy reveal-item">
        <p>{birthdayExperience.finaleMessage}</p>
        <p className="finale-hindi">{birthdayExperience.finaleHindi}</p>
        <div className="wish-experience" aria-live="polite">
          <p className="wish-invitation">Close your eyes, Kajal Ji...<br /><span>Make a beautiful birthday wish ✨</span></p>
          {!wishMade ? (
            <button type="button" className="wish-button" onClick={() => setWishMade(true)}>
              Make a wish &amp; blow out the candles <span aria-hidden="true">✦</span>
            </button>
          ) : (
            <div className="wish-result">
              <p className="wish-message">May every beautiful wish in your heart come true.</p>
              {!celebrationContinued ? (
                <button type="button" className="wish-button" onClick={() => setCelebrationContinued(true)}>
                  Continue to the celebration <span aria-hidden="true">↗</span>
                </button>
              ) : (
                <p className="celebration-message">The celebration is yours, Kajal Ji. Happy Birthday! ✨</p>
              )}
            </div>
          )}
        </div>
      </div>
      <div className="finale-signoff"><span>FOR OUR</span><strong>{birthdayExperience.recipientName}</strong><span>JANAMDIN MUBARAK · ♥</span></div>
    </section>
  );
}

function LetterSection() {
  const [isOpen, setIsOpen] = useState(false);
  const [paperHeight, setPaperHeight] = useState(0);
  const ref = useReveal();
  const paperRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const paper = paperRef.current;
    if (!isOpen || !paper) return;
    const measure = () => setPaperHeight(paper.scrollHeight + 2);
    measure();
    const observer = "ResizeObserver" in window ? new ResizeObserver(measure) : null;
    observer?.observe(paper);
    window.addEventListener("resize", measure);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [isOpen]);

  return (
    <section className="letter-section section-shell" id="letter" ref={ref}>
      <div className="letter-floral" aria-hidden="true"><Bloom tone="ivory" /><Bloom tone="blush" /></div>
      <div className="letter-intro reveal-item"><p className="eyebrow"><span className="eyebrow-line" /> THE WORDS THAT MATTER</p><h2>{birthdayExperience.letterHeading}</h2><p>A little note, saved just for Kajal Ji.</p><p className="letter-intro-hindi">दिल से, सिर्फ़ आपके लिए।</p></div>
      <div className={`letter-object reveal-item${isOpen ? " is-open" : ""}`}>
        <div className="letter-object-shadow" aria-hidden="true" />
        <div className="paper-reveal" aria-hidden={!isOpen} style={{ "--paper-height": `${paperHeight}px` } as CSSProperties}>
          <article className="paper-letter" id="birthday-letter" ref={paperRef}>
          <p className="letter-script">For you, Kajal Ji</p><h3>{birthdayExperience.letterGreeting}</h3>
          {birthdayExperience.letterParagraphs.map((paragraph) => <p key={paragraph.text} className={paragraph.language === "hi" ? "letter-hindi" : undefined}>{paragraph.text}</p>)}
          <p className="letter-signoff">{birthdayExperience.letterSignoff},</p><p className="letter-signature">Always, your family <span>♥</span></p>
          </article>
        </div>
        <button className="letter-envelope" type="button" aria-expanded={isOpen} aria-controls="birthday-letter" onClick={() => setIsOpen((value) => !value)}>
          <span className="envelope-lining" /><span className="letter-envelope-front" /><span className="letter-envelope-flap" /><span className="letter-envelope-seal" aria-hidden="true">K</span><span className="envelope-action">{isOpen ? "Fold this note" : "Open your letter"} <span aria-hidden="true">↗</span></span>
        </button>
      </div>
      <p className="letter-edit-note reveal-item">Dil se, Kajal Ji — with all our love.</p>
    </section>
  );
}

function MusicDock({
  audioRef, source, isPlaying, isMuted, currentTime, duration, volume, error, onToggle, onMute, onSeek, onVolume,
}: {
  audioRef: RefObject<HTMLAudioElement | null>; source: string | null; isPlaying: boolean; isMuted: boolean; currentTime: number; duration: number; volume: number; error: string | null;
  onToggle: () => void; onMute: () => void; onSeek: (value: number) => void; onVolume: (value: number) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const formatTime = (time: number) => Number.isFinite(time) ? `${Math.floor(time / 60)}:${Math.floor(time % 60).toString().padStart(2, "0")}` : "0:00";
  if (!source) return <div className="music-dock music-unavailable" role="status"><span className="music-note" aria-hidden="true">♫</span><span><b>Music, when you’re ready</b><small>Add your song in the birthday settings</small></span></div>;
  return (
    <>
      <audio ref={audioRef} src={source} preload="none" />
      <div className={`music-dock${isPlaying ? " is-playing" : ""}${expanded ? " is-expanded" : ""}`}>
        <button className="music-play" type="button" onClick={onToggle} aria-label={isPlaying ? "Pause music" : "Play music"}>{isPlaying ? "Ⅱ" : "▶"}</button>
        <div className="music-disc" aria-hidden="true"><i>♫</i></div>
        <div className="music-info"><div className="music-title-row"><span className="music-label">YOUR LITTLE SOUNDTRACK</span><span className="music-time">{formatTime(currentTime)} / {formatTime(duration)}</span></div><strong>Dilruba Dilnasheen</strong><input className="music-progress" type="range" min="0" max={duration || 1} value={Math.min(currentTime, duration || 1)} onChange={(event) => onSeek(Number(event.target.value))} aria-label="Seek through music" />{error && <span className="music-error" role="status">{error}</span>}</div>
        <div className="audio-visualizer" aria-hidden="true">{Array.from({ length: 13 }, (_, index) => <i key={index} style={{ "--i": index, "--delay": `${index * -47}ms` } as CSSProperties} />)}</div>
        <button className="music-mute" type="button" onClick={onMute} aria-label={isMuted ? "Unmute music" : "Mute music"}>{isMuted ? "MUTE" : "SOUND"}</button>
        <input className="music-volume" type="range" min="0" max="1" step="0.05" value={volume} onChange={(event) => onVolume(Number(event.target.value))} aria-label="Music volume" />
        <button className="music-expand" type="button" onClick={() => setExpanded((value) => !value)} aria-expanded={expanded} aria-label={expanded ? "Collapse music player" : "Expand music player"}>{expanded ? "⌄" : "⌃"}</button>
      </div>
    </>
  );
}

function App() {
  const [introComplete, setIntroComplete] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [audioError, setAudioError] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const syncTime = () => setCurrentTime(audio.currentTime);
    const syncDuration = () => setDuration(audio.duration);
    const handlePlay = () => { setAudioError(null); setIsPlaying(true); };
    const handlePause = () => setIsPlaying(false);
    const handleEnded = () => setIsPlaying(false);
    const handleError = () => { setIsPlaying(false); setAudioError("This song couldn’t be loaded."); };
    audio.addEventListener("timeupdate", syncTime);
    audio.addEventListener("loadedmetadata", syncDuration);
    audio.addEventListener("durationchange", syncDuration);
    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("error", handleError);
    return () => {
      audio.pause();
      audio.removeEventListener("timeupdate", syncTime);
      audio.removeEventListener("loadedmetadata", syncDuration);
      audio.removeEventListener("durationchange", syncDuration);
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("error", handleError);
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) { audioRef.current.volume = volume; audioRef.current.muted = isMuted; }
  }, [isMuted, volume]);

  const startMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    void audio.play().catch(() => setAudioError("Tap play to start your song."));
  };
  const toggleMusic = () => { const audio = audioRef.current; if (!audio) return; if (audio.paused) startMusic(); else audio.pause(); };
  const seekMusic = (value: number) => { if (audioRef.current) audioRef.current.currentTime = value; };

  return (
    <div className={`birthday-site${introComplete ? " has-entered" : ""}`}>
      {!introComplete && <Intro onEnter={() => setIntroComplete(true)} onStartMusic={startMusic} />}
      <div className="experience">
        <SiteNav />
        <main>
          <Hero />
          <EditorialPortrait />
          <MemorySection />
          <Gallery onSelect={setSelectedIndex} />
          <LetterSection />
          <Finale />
        </main>
        <footer className="site-footer"><span>MADE WITH LOVE, FOR {birthdayExperience.recipientName.toUpperCase()}</span><a href="#home">A LITTLE MORE LOVE ↑</a></footer>
      </div>
      <MusicDock audioRef={audioRef} source={birthdayExperience.audioSrc} isPlaying={isPlaying} isMuted={isMuted} currentTime={currentTime} duration={duration} volume={volume} error={audioError} onToggle={toggleMusic} onMute={() => setIsMuted((value) => !value)} onSeek={seekMusic} onVolume={setVolume} />
      <Lightbox selectedIndex={selectedIndex} onClose={closeLightbox} onSelect={setSelectedIndex} />
    </div>
  );
}

export default App;

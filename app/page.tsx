"use client";

import { useEffect, useRef, useState } from "react";

const snowflakes = ["✦", "·", "❄", "·", "✧", "·", "❄", "✦", "·", "❄", "·", "✧"];
const walnutPhotos = [
  { src: "/walnut-belly-rub.png", alt: "Walnut enjoying a belly rub", caption: "soft mornings" },
  { src: "/walnut-loaf.png", alt: "Walnut sitting like a loaf", caption: "professional loaf" },
  { src: "/walnut-box.png", alt: "Walnut peeking from a red box", caption: "box office" },
  { src: "/walnut-sleepy-box.png", alt: "Walnut curled up in a box", caption: "tiny cinnamon roll" },
  { src: "/walnut-desk.png", alt: "Walnut sitting beside the keyboard", caption: "quality control" },
];

export default function Home() {
  const [opened, setOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [catMood, setCatMood] = useState(false);
  const [activePhoto, setActivePhoto] = useState(0);
  const [expandedPhoto, setExpandedPhoto] = useState<number | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const attemptAutoplay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    void audio.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
  };

  useEffect(() => {
    attemptAutoplay();
  }, []);

  useEffect(() => {
    if (expandedPhoto === null) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setExpandedPhoto(null);
      if (event.key === "ArrowRight") setExpandedPhoto((current) => current === null ? null : (current + 1) % walnutPhotos.length);
      if (event.key === "ArrowLeft") setExpandedPhoto((current) => current === null ? null : (current - 1 + walnutPhotos.length) % walnutPhotos.length);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [expandedPhoto]);

  const startMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = false;
    setIsMuted(false);
    void audio.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
  };

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      startMusic();
      return;
    }
    audio.muted = !audio.muted;
    setIsMuted(audio.muted);
  };

  const showNextPhoto = () => setActivePhoto((current) => (current + 1) % walnutPhotos.length);
  const showPreviousPhoto = () => setActivePhoto((current) => (current - 1 + walnutPhotos.length) % walnutPhotos.length);
  const showPreviousExpandedPhoto = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    setExpandedPhoto((current) => current === null ? null : (current - 1 + walnutPhotos.length) % walnutPhotos.length);
  };
  const showNextExpandedPhoto = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    setExpandedPhoto((current) => current === null ? null : (current + 1) % walnutPhotos.length);
  };

  return (
    <main className={`card-page ${opened ? "is-open" : ""}`}>
      <audio ref={audioRef} className="card-audio" src="/cardmusic.mp3" autoPlay loop preload="auto" onCanPlay={attemptAutoplay} onPlay={() => setIsPlaying(true)} onPause={() => setIsPlaying(false)} onVolumeChange={(event) => setIsMuted(event.currentTarget.muted)} aria-label="Card music" />
      <div className="snowfall" aria-hidden="true">{snowflakes.map((flake, index) => <span key={index} style={{ animationDelay: `${index * -1.4}s`, left: `${6 + index * 8}%` }}>{flake}</span>)}</div>
      {!opened ? (
        <section className="cover" aria-label="Christmas card cover">
          <div className="cover-stars" aria-hidden="true">✦　·　✧　·　✦</div>
          <p className="eyebrow">A little Christmas note</p>
          <div className="cover-ornament" aria-hidden="true"><span>✶</span></div>
          <h1>For <em>Alina,</em><br />Jon &amp; Walnut</h1>
          <p className="cover-subtitle">Three names that make the season brighter.</p>
          <button className="open-button" onClick={() => { startMusic(); setOpened(true); }} type="button">Open your card <span>→</span></button>
          <p className="tiny-note">best enjoyed with something warm to drink</p>
        </section>
      ) : (
        <section className="inside" aria-label="Christmas greeting card">
          <header className="topbar"><span className="brand-mark">✦ <span>THE WALNUT POST</span></span><button className={`music-button ${isPlaying && !isMuted ? "playing" : ""}`} onClick={toggleMusic} type="button" aria-pressed={isMuted}><span className="music-icon">♫</span> {isPlaying && !isMuted ? "mute" : "unmute"}</button></header>
          <div className="hero-grid">
            <div className="hero-copy"><p className="eyebrow">Merry everything, always</p><h2>May your Christmas<br /><em>feel like home.</em></h2><p className="greeting">Alina &amp; Jon, wishing you a holiday full of soft lights, slow mornings, and the kind of laughter that keeps going after dinner.</p><div className="signature"><span>cheers,</span><strong>Yiwei</strong></div></div>
            <div className={`room-scene ${catMood ? "cat-happy" : ""}`}><div className="moon" /><div className="window"><i /><i /><i /><i /></div><div className="tree"><span className="star">✦</span><i /><i /><i /><b /><b /><b /></div><div className="mantel"><span>❄</span><span>✶</span><span>❄</span></div><div className="fireplace"><span className="flame" /><span className="flame small" /><div className="fireplace-mouth" /></div><button className="walnut" onClick={() => setCatMood(!catMood)} type="button" aria-label="Pet Walnut">{catMood ? "ฅ^•ﻌ•^ฅ" : "=^•ﻌ•^="}</button><p className="scene-caption">{catMood ? "Walnut says: more treats, please." : "Walnut has claimed the coziest spot."}</p></div>
          </div>
          <div className="divider"><span>✦</span><i /><span>✦</span><i /><span>✦</span></div>
          <section className="memory-section"><div className="section-heading"><div><p className="eyebrow">A little space for your year</p><h3>Joey, in his element</h3></div><span className="collage-note">click through, then expand</span></div><div className="cat-deck" aria-label="Joey photo album">{walnutPhotos.map((photo, index) => { const position = (index - activePhoto + walnutPhotos.length) % walnutPhotos.length; return <button className={`cat-card cat-card-${position}`} key={photo.src} onClick={() => position === 0 ? setExpandedPhoto(index) : setActivePhoto(index)} type="button" aria-label={position === 0 ? `Expand Joey photo: ${photo.caption}` : `Show Joey photo: ${photo.caption}`} aria-pressed={position === 0}><img src={photo.src} alt={photo.alt} /><span>{photo.caption}</span></button>; })}</div><div className="deck-controls"><button onClick={showPreviousPhoto} type="button">previous</button><span aria-live="polite">{activePhoto + 1} / {walnutPhotos.length}</span><button onClick={showNextPhoto} type="button">next</button></div></section>
          <footer><span>made with a little extra sparkle</span><span>DEC 25 · 2026</span><span>♥ for A + J + WALNUT</span></footer>
        </section>
      )}
      {expandedPhoto !== null && <div className="photo-lightbox" role="dialog" aria-modal="true" aria-label={`Expanded Joey photo: ${walnutPhotos[expandedPhoto].caption}`} onClick={() => setExpandedPhoto(null)}><button className="lightbox-close" type="button" onClick={() => setExpandedPhoto(null)} aria-label="Close full-screen photo">close</button><button className="lightbox-nav lightbox-previous" type="button" onClick={showPreviousExpandedPhoto} aria-label="Previous Joey photo">previous</button><img src={walnutPhotos[expandedPhoto].src} alt={walnutPhotos[expandedPhoto].alt} onClick={(event) => event.stopPropagation()} /><button className="lightbox-nav lightbox-next" type="button" onClick={showNextExpandedPhoto} aria-label="Next Joey photo">next</button><p>{walnutPhotos[expandedPhoto].caption}</p></div>}
    </main>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";

type Photo = { id: string; src: string; name: string };

const snowflakes = ["✦", "·", "❄", "·", "✧", "·", "❄", "✦", "·", "❄", "·", "✧"];

export default function Home() {
  const [opened, setOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [catMood, setCatMood] = useState(false);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [wish, setWish] = useState("");
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const attemptAutoplay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    void audio.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
  };

  useEffect(() => {
    attemptAutoplay();
  }, []);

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

  const addPhotos = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []).filter((file) => file.type.startsWith("image/")).slice(0, 12);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => setPhotos((current) => [...current, { id: `${file.name}-${file.lastModified}`, src: String(reader.result), name: file.name }]);
      reader.readAsDataURL(file);
    });
    event.target.value = "";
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
          <section className="memory-section"><div className="section-heading"><div><p className="eyebrow">A little space for your year</p><h3>Pin up a memory</h3></div><label className="upload-button">+ add photos<input type="file" accept="image/*" multiple onChange={addPhotos} /></label></div>{photos.length === 0 ? <div className="photo-empty"><div className="polaroid ghost"><span>✦</span></div><p>Upload a few favorite moments<br /><small>They stay right here on this device.</small></p><div className="polaroid ghost second"><span>❄</span></div></div> : <div className="photo-wall">{photos.map((photo) => <figure className="photo" key={photo.id}><img src={photo.src} alt={photo.name} /><figcaption>{photo.name.replace(/\.[^/.]+$/, "")}</figcaption></figure>)}<label className="photo-add">+<input type="file" accept="image/*" multiple onChange={addPhotos} aria-label="Add more photos" /></label></div>}</section>
          <section className="wish-section"><div><p className="eyebrow">One tiny tradition</p><h3>Leave a wish for 2026</h3></div><form onSubmit={(event) => { event.preventDefault(); if (wish.trim()) setWish(wish.trim()); }}><input value={wish} onChange={(event) => setWish(event.target.value)} placeholder="Something good is coming..." aria-label="Your wish for 2026" /><button type="submit" aria-label="Save wish">↗</button></form>{wish && <p className="saved-wish">“{wish}” <span>✦</span></p>}</section>
          <footer><span>made with a little extra sparkle</span><span>DEC 25 · 2026</span><span>♥ for A + J + W</span></footer>
        </section>
      )}
    </main>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";

type Photo = { id: string; src: string; name: string };

const snowflakes = ["✦", "·", "❄", "·", "✧", "·", "❄", "✦", "·", "❄", "·", "✧"];

function playNote(audio: AudioContext, frequency: number, start: number, duration: number) {
  const oscillator = audio.createOscillator();
  const gain = audio.createGain();
  oscillator.type = "sine";
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(0.09, start + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  oscillator.connect(gain).connect(audio.destination);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.04);
}

export default function Home() {
  const [opened, setOpened] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [catMood, setCatMood] = useState(false);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [wish, setWish] = useState("");
  const audioRef = useRef<AudioContext | null>(null);
  const musicTimerRef = useRef<number | null>(null);

  useEffect(() => () => {
    if (musicTimerRef.current) window.clearInterval(musicTimerRef.current);
    void audioRef.current?.close();
  }, []);

  const toggleMusic = () => {
    if (musicOn) {
      if (musicTimerRef.current) window.clearInterval(musicTimerRef.current);
      musicTimerRef.current = null;
      setMusicOn(false);
      return;
    }
    const AudioContextClass = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;
    const audio = audioRef.current ?? new AudioContextClass();
    audioRef.current = audio;
    void audio.resume();
    const melody = [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880, 698.46];
    const playPhrase = () => {
      const now = audio.currentTime;
      melody.forEach((note, index) => playNote(audio, note, now + index * 0.24, 0.42));
      playNote(audio, 261.63, now, 1.7);
      playNote(audio, 329.63, now + 0.72, 1.3);
    };
    playPhrase();
    musicTimerRef.current = window.setInterval(playPhrase, 1950);
    setMusicOn(true);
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
      <div className="snowfall" aria-hidden="true">{snowflakes.map((flake, index) => <span key={index} style={{ animationDelay: `${index * -1.4}s`, left: `${6 + index * 8}%` }}>{flake}</span>)}</div>
      {!opened ? (
        <section className="cover" aria-label="Christmas card cover">
          <div className="cover-stars" aria-hidden="true">✦　·　✧　·　✦</div>
          <p className="eyebrow">A little Christmas note</p>
          <div className="cover-ornament" aria-hidden="true"><span>✶</span></div>
          <h1>For <em>Alina,</em><br />Jon &amp; Walnut</h1>
          <p className="cover-subtitle">Three names that make the season brighter.</p>
          <button className="open-button" onClick={() => setOpened(true)} type="button">Open your card <span>→</span></button>
          <p className="tiny-note">best enjoyed with something warm to drink</p>
        </section>
      ) : (
        <section className="inside" aria-label="Christmas greeting card">
          <header className="topbar"><span className="brand-mark">✦ <span>THE WALNUT POST</span></span><button className={`music-button ${musicOn ? "playing" : ""}`} onClick={toggleMusic} type="button" aria-pressed={musicOn}><span className="music-icon">{musicOn ? "❚❚" : "♫"}</span> {musicOn ? "music playing" : "play a little music"}</button></header>
          <div className="hero-grid">
            <div className="hero-copy"><p className="eyebrow">Merry everything, always</p><h2>May your Christmas<br /><em>feel like home.</em></h2><p className="greeting">Alina &amp; Jon — wishing you a holiday full of soft lights, slow mornings, and the kind of laughter that keeps going after dinner.</p><div className="signature"><span>with love,</span><strong>your Christmas people</strong></div></div>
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

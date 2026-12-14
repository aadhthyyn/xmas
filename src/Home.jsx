import { useEffect, useRef, useState } from "react";

const snowflakes = Array.from({ length: 72 }, (_, index) => ({
  left: `${(index * 37 + 11) % 100}%`,
  delay: `${-((index * 13) % 19)}s`,
  duration: `${12 + ((index * 7) % 17)}s`,
  size: `${2 + ((index * 11) % 5)}px`,
  opacity: 0.25 + ((index * 17) % 70) / 100,
}));

const surprises = [
  "A little wonder is on its way to you.",
  "May your days be merry and bright.",
  "The best gifts are the moments we share.",
  "You made Santa's nice list. Obviously.",
];

function Snowfall({ gentle = false }) {
  return (
    <div className={`snowfall${gentle ? " snowfall-gentle" : ""}`} aria-hidden="true">
      {snowflakes.map((flake, index) => (
        <i
          className="snowflake"
          key={index}
          style={{
            left: flake.left,
            animationDelay: flake.delay,
            animationDuration: flake.duration,
            width: flake.size,
            height: flake.size,
            opacity: flake.opacity,
          }}
        />
      ))}
    </div>
  );
}

function Pine({ className = "" }) {
  return (
    <div className={`pine ${className}`} aria-hidden="true">
      <i className="pine-layer pine-layer-one" />
      <i className="pine-layer pine-layer-two" />
      <i className="pine-layer pine-layer-three" />
      <i className="pine-trunk" />
    </div>
  );
}

function Cabin({ className = "", warm = false }) {
  return (
    <div className={`cabin ${className}${warm ? " cabin-warm" : ""}`} aria-hidden="true">
      <i className="cabin-roof" />
      <i className="cabin-body">
        <b />
        <b />
        <em />
      </i>
      <i className="cabin-smoke"><b /><b /><b /></i>
    </div>
  );
}

function SleighIllustration() {
  return (
    <svg className="flying-sleigh" viewBox="0 0 360 150" role="img" aria-label="Santa and his reindeer flying through the night">
      <g className="sleigh-reindeer">
        <path d="M37 78c-9-10-12-19-9-29m9 29c-3-15-1-24 6-31m-6 28c10-8 15-17 15-27m-15 28c-11-3-20-2-29 3" />
        <path d="M68 77c-8-10-10-20-7-29m7 29c-2-14 1-24 8-31m-8 28c10-8 15-17 15-27m-15 28c-11-3-20-2-29 3" />
        <ellipse cx="46" cy="79" rx="22" ry="12" />
        <circle cx="69" cy="72" r="9" />
        <circle cx="73" cy="70" r="1.5" className="sleigh-eye" />
        <path d="m75 63 7-5m-8 5-2-7m-28 39-4 14m17-13 5 13m-11-18 17 10" />
        <circle cx="31" cy="75" r="4" className="rudolph-nose" />
      </g>
      <path className="reindeer-harness" d="M76 78c32 1 43-9 68-11" />
      <path className="sleigh-runner" d="M145 117c43 12 81-2 92-17m-92 17c-8 0-13 6-7 10 18 11 67 5 91-12" />
      <path className="sleigh-body" d="M152 87c14-21 45-23 74-11 13 5 17 14 12 23-8 16-45 21-74 13-13-3-19-14-12-25Z" />
      <path className="sleigh-gold" d="M156 94c24 10 53 13 78 1m-28-26 13 43m-33-46 12 46" />
      <g className="santa-in-sleigh">
        <circle cx="194" cy="58" r="13" fill="#f3c7a6" />
        <path d="M180 61c4 11 23 14 29 1-1 18-21 22-29 7Z" fill="#fff5e8" />
        <path d="M177 59c3-16 20-20 32-7l-4 9-27 4z" fill="#c9353b" />
        <path d="m190 43 2-12c13 4 22 11 25 21l-10 4Z" fill="#c9353b" />
        <circle cx="191" cy="42" r="5" fill="#fff5e8" />
        <path d="M174 81c12-12 30-13 45-4l-4 16-37 1Z" fill="#c9353b" />
        <path d="m178 77-11 10m45-10 10 9" stroke="#fff5e8" strokeWidth="5" strokeLinecap="round" />
      </g>
      <g className="gift-sack">
        <path d="M226 67c2-13 30-13 33 0l8 25c-10 10-33 10-43 0Z" fill="#b23942" />
        <path d="M226 68c11 5 24 6 34-1" fill="none" stroke="#eacb8b" strokeWidth="3" />
        <circle cx="241" cy="79" r="3" fill="#f0d48f" />
        <circle cx="252" cy="87" r="3" fill="#f0d48f" />
      </g>
    </svg>
  );
}

function HeroWorld({ onSnowball }) {
  return (
    <div className="hero-world" onClick={onSnowball} aria-label="Snowy Christmas village scene">
      <div className="aurora aurora-one" />
      <div className="aurora aurora-two" />
      <div className="moon" />
      <div className="hero-stars" />
      <div className="distant-mountains" />
      <div className="village-line village-line-back">
        <Cabin className="cabin-back cabin-one" />
        <Cabin className="cabin-back cabin-two" warm />
        <Cabin className="cabin-back cabin-three" />
        <Pine className="pine-small pine-back-one" />
        <Pine className="pine-small pine-back-two" />
      </div>
      <div className="hero-tree-wrap">
        <div className="hero-tree-star">✦</div>
        <Pine className="hero-pine" />
        <span className="hero-tree-light light-a" />
        <span className="hero-tree-light light-b" />
        <span className="hero-tree-light light-c" />
        <span className="hero-tree-light light-d" />
      </div>
      <div className="village-line village-line-front">
        <Cabin className="cabin-front cabin-four" warm />
        <Cabin className="cabin-front cabin-five" />
        <Pine className="pine-small pine-front-one" />
        <Pine className="pine-small pine-front-two" />
      </div>
      <div className="hero-snowbank" />
      <div className="running-santa" aria-hidden="true">
        <span className="runner-hat">◆</span><span className="runner-head" />
        <span className="runner-beard" /><span className="runner-body" />
        <span className="runner-arm" /><span className="runner-leg runner-leg-one" />
        <span className="runner-leg runner-leg-two" /><span className="runner-sack">●</span>
      </div>
      <div className="sleigh-flight"><SleighIllustration /></div>
      <div className="hero-hint"><span className="hint-sparkle">✧</span> Tap the snow to make a snowball</div>
      <Snowfall />
    </div>
  );
}

function countdownParts() {
  const now = new Date();
  let year = now.getFullYear();
  let christmas = new Date(year, 11, 25);
  if (christmas.getTime() <= now.getTime()) christmas = new Date(year + 1, 11, 25);
  const remaining = christmas - now;
  return [
    { label: "days", value: Math.floor(remaining / 86400000) },
    { label: "hours", value: Math.floor((remaining / 3600000) % 24) },
    { label: "minutes", value: Math.floor((remaining / 60000) % 60) },
    { label: "seconds", value: Math.floor((remaining / 1000) % 60) },
  ];
}

function Home() {
  const [countdown, setCountdown] = useState(countdownParts);
  const [openedGift, setOpenedGift] = useState(null);
  const [activeOrnament, setActiveOrnament] = useState(-1);
  const [dance, setDance] = useState(false);
  const [hoho, setHoho] = useState(false);
  const [fireworks, setFireworks] = useState(false);
  const [lightsOn, setLightsOn] = useState(true);
  const [musicOn, setMusicOn] = useState(false);
  const [snowball, setSnowball] = useState(null);
  const audioRef = useRef(null);
  const melodyRef = useRef(null);
  const snowTimeout = useRef(null);

  useEffect(() => {
    const timer = window.setInterval(() => setCountdown(countdownParts()), 1000);
    const reveals = document.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }),
      { threshold: 0.14 },
    );
    reveals.forEach((element) => observer.observe(element));
    return () => {
      window.clearInterval(timer);
      observer.disconnect();
      window.clearInterval(melodyRef.current);
      window.clearTimeout(snowTimeout.current);
      audioRef.current?.close();
    };
  }, []);

  const toggleMusic = async () => {
    if (musicOn) {
      window.clearInterval(melodyRef.current);
      melodyRef.current = null;
      setMusicOn(false);
      return;
    }
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const context = audioRef.current || new AudioContext();
    audioRef.current = context;
    await context.resume();
    const notes = [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880, 698.46];
    let noteIndex = 0;
    const playNote = () => {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = "sine";
      oscillator.frequency.value = notes[noteIndex++ % notes.length];
      gain.gain.setValueAtTime(0.0001, context.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.035, context.currentTime + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.7);
      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start();
      oscillator.stop(context.currentTime + 0.72);
    };
    playNote();
    melodyRef.current = window.setInterval(playNote, 780);
    setMusicOn(true);
  };

  const throwSnowball = (event) => {
    if (event.target.closest("a, button")) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const point = {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      id: Date.now(),
    };
    setSnowball(point);
    window.clearTimeout(snowTimeout.current);
    snowTimeout.current = window.setTimeout(() => setSnowball(null), 900);
  };

  const showFireworks = () => {
    setFireworks(true);
    window.setTimeout(() => setFireworks(false), 1800);
  };

  const showHoho = () => {
    setHoho(true);
    window.setTimeout(() => setHoho(false), 1600);
  };

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Wintervale home">
          <span className="brand-mark">✳</span><span>WINTER<span className="brand-light">VALE</span></span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#village">The village</a>
          <a href="#tree">Tree magic</a>
          <a href="#workshop">Workshop</a>
          <a href="#countdown">Countdown</a>
        </nav>
        <button className={`sound-toggle${musicOn ? " sound-playing" : ""}`} onClick={toggleMusic} aria-pressed={musicOn}>
          <span className="sound-bars"><i /><i /><i /><i /></span>
          {musicOn ? "SOUND ON" : "SOUND OFF"}
        </button>
      </header>

      <section className="hero-section" id="home">
        <HeroWorld onSnowball={throwSnowball} />
        {snowball && (
          <span className="snowball-effect" style={{ left: snowball.x, top: snowball.y }} key={snowball.id} aria-hidden="true">
            ❄
          </span>
        )}
        {fireworks && <div className="firework-overlay" aria-hidden="true"><i /><i /><i /></div>}
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow"><span /> THE MOST WONDERFUL TIME IS HERE <span /></p>
          <h1>Merry<br /><em>Christmas</em></h1>
          <p className="hero-subtitle">A little wonder is waiting for you.</p>
          <div className="hero-actions">
            <a className="button button-gold" href="#village">Explore the wonderland <span>↗</span></a>
            <a className="button button-quiet" href="#workshop"><span className="play-icon">▶</span> Meet Santa</a>
          </div>
        </div>
        <div className="hero-caption"><span>01</span><i /> A WINTER NIGHT IN WINTERVALE</div>
        <div className="scroll-cue"><span>SCROLL TO WANDER</span><i /></div>
        <div className="hero-coordinates">N 25° &nbsp; W 12° <span>·</span> DECEMBER, ALWAYS</div>
        <div className="hero-scroll-track"><i /></div>
      </section>

      <section className="intro-section" id="village">
        <div className="intro-topline">
          <span className="eyebrow">WELCOME, WANDERER</span>
          <span className="intro-rule" />
          <span className="section-index">A WORLD MADE OF WONDER &nbsp; / &nbsp; 01</span>
        </div>
        <div className="intro-layout">
          <h2 data-reveal>Somewhere<br />between <em>snowfall</em><br />and a wish.</h2>
          <div className="intro-copy" data-reveal>
            <p>There’s a place tucked away at the edge of the northern lights where every window glows, every bell has a story, and Christmas never quite ends.</p>
            <a href="#tree" className="text-link">Come a little closer <span>↗</span></a>
          </div>
        </div>
        <div className="village-panorama" data-reveal>
          <div className="panorama-sky"><span className="panorama-star star-one">✦</span><span className="panorama-star star-two">✧</span></div>
          <div className="panorama-hill hill-back" />
          <div className="panorama-pines"><Pine /><Pine /><Pine /><Pine /><Pine /></div>
          <div className="panorama-cabins"><Cabin warm /><Cabin /><Cabin warm /><Cabin /><Cabin warm /></div>
          <div className="panorama-hill hill-front" />
          <div className="panorama-train">🚂 <span>· · · ·</span></div>
          <Snowfall gentle />
          <div className="panorama-label"><span>THE LITTLE VILLAGE</span><span>ALWAYS OPEN, ALWAYS SNOWING</span></div>
        </div>
        <div className="village-notes">
          <span><i>✦</i> 1,248 tiny lights</span><span><i>✦</i> 7 freshly baked gingerbreads</span><span><i>✦</i> 100% chance of magic</span>
        </div>
      </section>

      <section className="tree-section" id="tree">
        <div className="section-heading" data-reveal>
          <span className="eyebrow">A LITTLE BIT OF MAGIC</span>
          <h2>Make a <em>wish.</em></h2>
          <p>Every light holds a little hope. Tap one and see what finds its way to you.</p>
        </div>
        <div className="tree-experience" data-reveal>
          <div className="tree-glow" />
          <div className="large-tree">
            <span className="tree-topper">✦</span>
            <i className="tree-tier tier-one" /><i className="tree-tier tier-two" /><i className="tree-tier tier-three" /><i className="tree-tier tier-four" />
            {Array.from({ length: 12 }, (_, index) => (
              <button
                className={`ornament ornament-${index % 4}${activeOrnament === index ? " ornament-active" : ""}`}
                style={{
                  top: `${88 + Math.floor(index / 3) * 83}px`,
                  left: `calc(50% + ${[-1, 0, 1][index % 3] * (48 + Math.floor(index / 3) * 15)}px)`,
                }}
                key={index}
                onClick={() => setActiveOrnament(index)}
                aria-label={`Make a wish on ornament ${index + 1}`}
              ><i /></button>
            ))}
            <div className="tree-trunk" />
          </div>
          <div className="tree-side-note"><span className="note-line" /><span>THE WISHING TREE</span><span>Planted 100 winters ago</span></div>
          <div className="tree-wish">{activeOrnament >= 0 ? <><span>✦</span> Your wish is on its way.</> : "TAP A LIGHT. MAKE A WISH."}</div>
          <div className="tree-gifts"><button onClick={() => setOpenedGift(surprises[0])}>✧</button><button onClick={() => setOpenedGift(surprises[2])}>✧</button><button onClick={() => setOpenedGift(surprises[1])}>✧</button></div>
        </div>
        <div className="tree-footer"><span>12 ornaments &nbsp; · &nbsp; infinite wishes</span><span>MADE WITH A LITTLE WONDER <i>✦</i></span></div>
      </section>

      <section className="workshop-section" id="workshop">
        <div className="workshop-art" aria-hidden="true">
          <div className="workshop-window"><div /><span>✦</span></div>
          <div className="workshop-roof" />
          <div className="workshop-wall"><span className="workshop-sign">SANTA’S<br />WORKSHOP</span><span className="workshop-door" /><span className="workshop-window-light" /><span className="workshop-garland">✦ · ✧ · ✦</span></div>
          <div className="workshop-ground" />
          <div className="workshop-santa">🎅</div>
          <div className="workshop-elf elf-one">🧝</div><div className="workshop-elf elf-two">🧝</div>
          <div className="workshop-conveyor"><i /><i /><i /><i /></div>
          <span className="workshop-spark spark-one">✦</span><span className="workshop-spark spark-two">✧</span>
        </div>
        <div className="workshop-content" data-reveal>
          <span className="eyebrow">A VERY BUSY LITTLE PLACE</span>
          <h2>Made with<br /><em>merry.</em></h2>
          <p>Past the candy-cane gate, the elves are wrapping, the kettle’s on, and someone’s definitely sneaking a cookie.</p>
          <div className="workshop-meta"><span>OPEN LATE ON CHRISTMAS EVE</span><i /></div>
        </div>
        <div className="gift-row" aria-label="Interactive surprise presents">
          {[0, 1, 2, 3].map((gift, index) => (
            <button className={`gift-box gift-box-${index + 1}`} key={gift} onClick={() => setOpenedGift(surprises[gift])} aria-label={`Open surprise present ${gift + 1}`}>
              <span className="gift-lid" /><span className="gift-ribbon" /><span className="gift-bow">✦</span><span className="gift-label">A LITTLE SURPRISE</span>
            </button>
          ))}
        </div>
        <Snowfall gentle />
      </section>

      <section className="flight-section">
        <div className="flight-art" aria-hidden="true">
          <div className="flight-moon" /><div className="flight-aurora" />
          <div className="flight-mountain mountain-one" /><div className="flight-mountain mountain-two" />
          <div className="flight-pines"><Pine /><Pine /><Pine /><Pine /></div>
          <div className="flight-sleigh"><SleighIllustration /></div>
          <span className="flight-trail">✧ · ✦ · ✧ ·</span>
          <Snowfall />
        </div>
        <div className="flight-copy" data-reveal>
          <span className="eyebrow">THE LONG WAY HOME</span>
          <h2>One night.<br /><em>All the way.</em></h2>
          <p>Over sleeping rooftops, through pine-scented skies, and right into the dreams of the world.</p>
          <span className="flight-stamp">CHRISTMAS EVE<br /><b>✦</b><br />EST. EVERY YEAR</span>
        </div>
        <span className="flight-number">NIGHT FLIGHT &nbsp; / &nbsp; 24.12</span>
      </section>

      <section className="fun-section" id="play">
        <div className="fun-heading" data-reveal>
          <span className="eyebrow">NO GROWN-UP RULES HERE</span>
          <h2>Go on. Get a little <em>snowy.</em></h2>
        </div>
        <div className="fun-grid">
          <div className={`fun-card dance-card${dance ? " santa-dancing" : ""}`} data-reveal>
            <div className="fun-card-art dance-art"><span className="fun-star star-left">✧</span><span className="dancing-santa">🎅</span><span className="fun-star star-right">✦</span><span className="dance-shadow" /></div>
            <div className="fun-card-info"><div><span className="fun-number">01 / THE DANCE</span><h3>Shake those<br />jingle bells.</h3></div><button onClick={() => setDance(!dance)} aria-pressed={dance}>{dance ? "STOP DANCING" : "MAKE SANTA DANCE"} <span>↗</span></button></div>
          </div>
          <div className="fun-card laugh-card" data-reveal>
            <div className="fun-card-art laugh-art"><div className={`laugh-santa${hoho ? " santa-laughing" : ""}`}>🎅</div><span className="hoho-text">{hoho ? "HO HO HO!" : "HA HA HA!"}</span><span className="laugh-stars">✧ ✦ ✧</span></div>
            <div className="fun-card-info"><div><span className="fun-number">02 / THE LAUGH</span><h3>It’s contagious.<br />We warned you.</h3></div><button onClick={showHoho}>MAKE SANTA LAUGH <span>↗</span></button></div>
          </div>
          <div className="fun-card fireworks-card" data-reveal>
            <div className={`fun-card-art fireworks-art${fireworks ? " fireworks-active" : ""}`}><span className="firework f-one">✺</span><span className="firework f-two">✺</span><span className="firework f-three">✺</span><span className="fireworks-caption">A SKY FULL<br />OF WISHES</span></div>
            <div className="fun-card-info"><div><span className="fun-number">03 / THE FIREWORKS</span><h3>Make the night<br />a little brighter.</h3></div><button onClick={showFireworks}>LIGHT UP THE SKY <span>↗</span></button></div>
          </div>
        </div>
        <p className="fun-footnote"><span>✦</span> P.S. You can tap the snowfall anywhere in the first scene.</p>
      </section>

      <section className="countdown-section" id="countdown">
        <div className="countdown-copy" data-reveal>
          <span className="eyebrow">THE BIG NIGHT IS GETTING CLOSER</span>
          <h2>Until the<br /><em>magic.</em></h2>
          <p>Make some cocoa. Find the softest blanket. It’ll be here before you know it.</p>
        </div>
        <div className="countdown-clock" data-reveal>
          {countdown.map(({ label, value }) => (
            <div className="count-unit" key={label}>
              <span className="count-number">{String(value).padStart(2, "0")}</span>
              <span className="count-label">{label}</span>
            </div>
          ))}
          <div className="clock-divider"><i /> <span>✦</span> <i /></div>
          <span className="clock-caption">UNTIL THE MOST WONDERFUL DAY</span>
        </div>
        <div className="countdown-decoration" aria-hidden="true">✦</div>
      </section>

      <section className="closing-section">
        <div className="closing-stars" aria-hidden="true">✧ &nbsp; · &nbsp; ✦ &nbsp; · &nbsp; ✧</div>
        <p className="eyebrow">WHEREVER YOU ARE</p>
        <h2>May your days be<br /><em>merry & bright.</em></h2>
        <a className="button button-gold" href="#home">Back to the beginning <span>↑</span></a>
        <span className="closing-flourish">✦</span>
      </section>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#home"><span className="brand-mark">✳</span><span>WINTER<span className="brand-light">VALE</span></span></a>
        <span>MADE FOR THE MAGIC IN ALL OF US</span>
        <span>© WINTERVALE, EVERY DECEMBER</span>
      </footer>

      <button className="lights-toggle" onClick={() => setLightsOn(!lightsOn)} aria-label={lightsOn ? "Turn the Christmas lights off" : "Turn the Christmas lights on"} aria-pressed={lightsOn}>
        <span className={lightsOn ? "lights-on" : ""}>✳</span>
      </button>
      {openedGift && (
        <div className="gift-modal-backdrop" role="presentation" onClick={() => setOpenedGift(null)}>
          <div className="gift-modal" role="dialog" aria-modal="true" aria-labelledby="gift-title" onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setOpenedGift(null)} aria-label="Close surprise">×</button>
            <span className="modal-sparkle">✦</span>
            <span className="eyebrow">A LITTLE SOMETHING FOR YOU</span>
            <h2 id="gift-title">{openedGift}</h2>
            <p>Wrapped with care, from Wintervale.</p>
            <button className="button button-gold" onClick={() => setOpenedGift(null)}>Keep the magic <span>✦</span></button>
          </div>
        </div>
      )}
      {!lightsOn && <div className="lights-dim-overlay" aria-hidden="true" />}
    </main>
  );
}

export default Home;

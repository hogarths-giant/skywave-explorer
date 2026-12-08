/* SkyWave Explorer — tiny WebAudio synth. No audio files needed.
   Sfx.click() Sfx.pop() Sfx.coin() Sfx.sparkle() Sfx.jump() Sfx.hit() Sfx.win() Sfx.lose()
   Sfx.whoosh() Sfx.splat() Sfx.boing() Sfx.error() Sfx.ding() Sfx.type()
   Sfx.tone(freq, dur, {type, vol, slide, delay})
   Sfx.play("C5 E5 G5 C6", {tempo:180, type:'square', vol:.15})   -> plays a note string once
   const stop = Sfx.loop("C4 E4 G4 E4", {tempo:140, type:'triangle', vol:.06})  -> background tune, call stop()
   Note strings: note names (C4, F#5, Bb3), "-" for rest, optional ":n" length multiplier e.g. "C5:2" */
(function () {
  let ctx = null, master = null;
  let muted = localStorage.getItem('sw.muted') === '1';

  function ac() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = muted ? 0 : 0.8;
      master.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  const NOTE = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  function freqOf(n) {
    if (typeof n === 'number') return n;
    const m = /^([A-Ga-g])([#b]?)(-?\d)$/.exec(n);
    if (!m) return 440;
    let s = NOTE[m[1].toUpperCase()] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0);
    const midi = (parseInt(m[3], 10) + 1) * 12 + s;
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  function tone(freq, dur = 0.12, o = {}) {
    const c = ac(); if (!c) return;
    const t = c.currentTime + (o.delay || 0);
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = o.type || 'square';
    osc.frequency.setValueAtTime(freqOf(freq), t);
    if (o.slide) osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqOf(o.slide)), t + dur);
    const v = o.vol == null ? 0.18 : o.vol;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(v, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g); g.connect(o.dest || master);
    osc.start(t); osc.stop(t + dur + 0.02);
  }

  function noise(dur = 0.2, o = {}) {
    const c = ac(); if (!c) return;
    const t = c.currentTime + (o.delay || 0);
    const len = Math.max(1, Math.floor(c.sampleRate * dur));
    const buf = c.createBuffer(1, len, c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const src = c.createBufferSource(); src.buffer = buf;
    const f = c.createBiquadFilter(); f.type = o.filter || 'lowpass';
    f.frequency.setValueAtTime(o.freq || 1200, t);
    if (o.sweep) f.frequency.exponentialRampToValueAtTime(o.sweep, t + dur);
    const g = c.createGain();
    g.gain.setValueAtTime(o.vol == null ? 0.2 : o.vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f); f.connect(g); g.connect(master);
    src.start(t); src.stop(t + dur);
  }

  function parse(str) {
    return str.trim().split(/\s+/).map(tok => {
      const [n, mul] = tok.split(':');
      return { n, len: mul ? parseFloat(mul) : 1 };
    });
  }

  function play(str, o = {}) {
    const beat = 60 / (o.tempo || 160);
    let t = o.delay || 0;
    for (const { n, len } of parse(str)) {
      if (n !== '-') tone(n, beat * len * 0.95, { type: o.type || 'square', vol: o.vol == null ? 0.12 : o.vol, delay: t });
      t += beat * len;
    }
    return t;
  }

  function loop(str, o = {}) {
    let alive = true, timer = null;
    const run = () => {
      if (!alive) return;
      const dur = play(str, o);
      timer = setTimeout(run, dur * 1000);
    };
    run();
    return function stop() { alive = false; clearTimeout(timer); };
  }

  const Sfx = {
    get ctx() { return ac(); },
    unlock() { ac(); },
    tone, noise, play, loop, freqOf,
    get muted() { return muted; },
    setMuted(m) {
      muted = !!m; localStorage.setItem('sw.muted', muted ? '1' : '0');
      if (master) master.gain.value = muted ? 0 : 0.8;
    },
    click()   { tone(1400, 0.03, { type: 'square', vol: 0.06 }); },
    type()    { tone(900 + Math.random() * 400, 0.02, { type: 'square', vol: 0.03 }); },
    pop()     { tone(500, 0.09, { type: 'sine', slide: 1200, vol: 0.25 }); },
    coin()    { tone('B5', 0.07, { vol: 0.12 }); tone('E6', 0.25, { vol: 0.12, delay: 0.07 }); },
    sparkle() { [0, 1, 2, 3, 4].forEach(i => tone(1800 + i * 350 + Math.random() * 200, 0.12, { type: 'sine', vol: 0.08, delay: i * 0.045 })); },
    jump()    { tone(300, 0.18, { type: 'square', slide: 700, vol: 0.1 }); },
    boing()   { tone(180, 0.35, { type: 'sine', slide: 520, vol: 0.3 }); tone(520, 0.2, { type: 'sine', slide: 260, vol: 0.15, delay: 0.25 }); },
    hit()     { noise(0.15, { freq: 900, vol: 0.3 }); tone(160, 0.15, { type: 'square', slide: 60, vol: 0.12 }); },
    splat()   { noise(0.3, { freq: 2200, sweep: 200, vol: 0.4 }); tone(220, 0.2, { type: 'sine', slide: 50, vol: 0.25 }); },
    whoosh()  { noise(0.35, { filter: 'bandpass', freq: 400, sweep: 3000, vol: 0.25 }); },
    error()   { tone(220, 0.12, { type: 'square', vol: 0.12 }); tone(160, 0.25, { type: 'square', vol: 0.12, delay: 0.13 }); },
    ding()    { tone('E6', 0.6, { type: 'sine', vol: 0.18 }); tone('B6', 0.6, { type: 'sine', vol: 0.08, delay: 0.01 }); },
    win()     { play('C5 E5 G5 C6:2 G5 C6:3', { tempo: 420, type: 'square', vol: 0.1 }); },
    lose()    { play('G4 F#4 F4 E4:3', { tempo: 200, type: 'triangle', vol: 0.2 }); },
    imIn()    { play('C5 G5:2', { tempo: 300, type: 'sine', vol: 0.2 }); },
    imMsg()   { tone('G5', 0.08, { type: 'sine', vol: 0.15 }); tone('D6', 0.14, { type: 'sine', vol: 0.15, delay: 0.09 }); },
    /* The classic handshake screech, approximated. Returns duration in seconds. */
    modem() {
      const c = ac(); if (!c) return 0;
      // dial tones
      const dtmf = [[697, 1209], [770, 1336], [852, 1477], [697, 1336], [770, 1209], [941, 1336], [852, 1209]];
      dtmf.forEach((p, i) => { tone(p[0], 0.09, { type: 'sine', vol: 0.09, delay: i * 0.12 }); tone(p[1], 0.09, { type: 'sine', vol: 0.09, delay: i * 0.12 }); });
      let d = dtmf.length * 0.12 + 0.3;
      tone(2100, 0.7, { type: 'sine', vol: 0.08, delay: d }); d += 0.75;
      tone(1300, 0.25, { type: 'square', vol: 0.05, delay: d }); tone(2400, 0.25, { type: 'sine', vol: 0.05, delay: d });
      d += 0.3;
      for (let i = 0; i < 10; i++) tone(900 + Math.random() * 2400, 0.09, { type: i % 2 ? 'sawtooth' : 'square', vol: 0.04, delay: d + i * 0.08 });
      noise(1.0, { filter: 'bandpass', freq: 1800, vol: 0.12, delay: d + 0.2 });
      return d + 1.2;
    }
  };
  window.Sfx = Sfx;
})();

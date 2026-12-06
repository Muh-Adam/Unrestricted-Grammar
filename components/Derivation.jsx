"use client";
import { createContext, useContext, useEffect, useRef, useState } from "react";

export const RULES = ["S → aSBC", "S → aBC", "CB → BC", "aB → ab", "bB → bb", "bC → bc", "cC → cc"];
// [string, indeks aturan, awal sorotan, panjang sorotan]
const D = [["S", -1, 0, 0], ["aSBC", 0, 0, 4], ["aaBCBC", 1, 1, 3], ["aaBBCC", 2, 3, 2], ["aabBCC", 3, 1, 2], ["aabbCC", 4, 2, 2], ["aabbcC", 5, 3, 2], ["aabbcc", 6, 4, 2]];
const LAST = D.length - 1;
const Ctx = createContext(null);

export function DerivationProvider({ children }) {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  const touched = useRef(false);

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setI((p) => Math.min(p + 1, LAST)), 1400);
    return () => clearInterval(t);
  }, [playing]);

  useEffect(() => { if (i === LAST) setPlaying(false); }, [i]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => { if (!touched.current) setPlaying(true); }, 1800);
    return () => clearTimeout(t);
  }, []);

  const act = (fn) => () => { touched.current = true; fn(); };
  const value = {
    i, playing, step: D[i],
    next: act(() => { setPlaying(false); setI((p) => Math.min(p + 1, LAST)); }),
    prev: act(() => { setPlaying(false); setI((p) => Math.max(p - 1, 0)); }),
    reset: act(() => { setPlaying(false); setI(0); }),
    toggle: act(() => {
      if (playing) setPlaying(false);
      else { if (i === LAST) setI(0); setPlaying(true); }
    }),
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

const useDerivation = () => useContext(Ctx);

export function DerivationPlayer() {
  const { i, playing, step, next, prev, reset, toggle } = useDerivation();
  const [str, rule, h, l] = step;
  return (
    <div className="player" aria-label="Simulasi derivasi">
      <h2>Derivasi <span className="m">aabbcc</span></h2>
      <small>Grammar untuk bahasa a<sup>n</sup>b<sup>n</sup>c<sup>n</sup>. Kotak emas menunjukkan bagian yang baru diganti.</small>
      <div className="tape" aria-live="polite">
        {[...str].map((ch, k) => (
          <span key={`${i}-${k}`} className={"c" + (/[A-Z]/.test(ch) ? " nt" : "") + (i > 0 && k >= h && k < h + l ? " hit" : "")}>{ch}</span>
        ))}
      </div>
      <div className="rulebox">
        {i === 0 ? <>Mulai dari simbol awal <strong>S</strong>. Tekan Putar atau Berikutnya.</>
          : i === LAST ? <>Selesai. Derivasi menghasilkan <strong>aabbcc</strong>, semua simbolnya sudah terminal.</>
          : <>Terapkan aturan <strong>{RULES[rule]}</strong><br /><span className="faded">{D[i - 1][0]} ⇒ {str}</span></>}
      </div>
      <div className="bar"><i style={{ width: `${(i / LAST) * 100}%` }} /></div>
      <div className="ctrl">
        <button onClick={prev} disabled={i === 0}>Sebelumnya</button>
        <button className="go" onClick={toggle}>{playing ? "Jeda" : i === LAST ? "Putar ulang" : "Putar"}</button>
        <button onClick={next} disabled={i === LAST}>Berikutnya</button>
        <button onClick={reset}>Ulangi</button>
        <span className="count">Langkah {i} / {LAST}</span>
      </div>
    </div>
  );
}

export function RuleList() {
  const { step } = useDerivation();
  return (
    <ol>
      {RULES.map((r, k) => <li key={r} className={k === step[1] ? "on" : ""}>{r}</li>)}
    </ol>
  );
}

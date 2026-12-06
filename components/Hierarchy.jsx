"use client";
import { useState } from "react";

const T = [
  { n: "Tipe 3 · Regular", f: "A → aB  atau  A → a", m: "Finite Automaton (DFA/NFA)", d: "Aturan sangat terbatas; cocok untuk pola sederhana yang dapat dikenali tanpa memori tambahan." },
  { n: "Tipe 2 · Context-Free", f: "A → γ", m: "Pushdown Automaton (PDA)", d: "Sisi kiri aturan hanya satu nonterminal, contohnya A → aAb." },
  { n: "Tipe 1 · Context-Sensitive", f: "αAβ → αγβ,  γ ≠ ε", m: "Linear Bounded Automaton (LBA)", d: "Penggantian simbol dapat bergantung pada konteks di sekitarnya, dan panjang string tidak boleh berkurang (dengan pengecualian teknis untuk S → ε)." },
  { n: "Tipe 0 · Unrestricted", f: "α → β,  α memuat ≥ 1 nonterminal", m: "Turing Machine", d: "Sisi kiri boleh terdiri dari beberapa simbol, asalkan mengandung minimal satu nonterminal. Tidak ada syarat bahwa panjang string harus bertambah atau tetap." },
];

export default function Hierarchy() {
  const [cur, setCur] = useState(3);
  const t = T[cur];
  return (
    <div className="hier">
      <div className="rings" aria-hidden="true">
        {[0, 1, 2, 3].map((n) => (
          <div key={n} className={"ring" + (cur === 3 - n ? " on" : "")} data-t={n}
            onClick={(e) => { e.stopPropagation(); setCur(3 - n); }}>
            {n === 3 ? <>Tipe 3<br />Regular</> : `Tipe ${n}`}
          </div>
        ))}
      </div>
      <div>
        <div className="tabs" role="tablist">
          {T.map((x, k) => (
            <button key={x.n} role="tab" aria-selected={cur === k} onClick={() => setCur(k)}>{x.n}</button>
          ))}
        </div>
        <div className="panel swap" key={cur} role="tabpanel" aria-live="polite">
          <h3>{t.n}</h3>
          <div className="form">{t.f}</div>
          <dl><dt>Mesin pengenal</dt><dd>{t.m}</dd><dt>Ciri</dt><dd>{t.d}</dd></dl>
        </div>
      </div>
    </div>
  );
}

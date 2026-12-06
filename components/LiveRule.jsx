"use client";
import { useState } from "react";

export default function LiveRule() {
  const [applied, setApplied] = useState(false);
  return (
    <div className="live">
      <span className="m" style={{ fontSize: "1.3rem" }}>AB → a</span>
      <span className="code">
        <span>x</span><span className="a">{applied ? "a" : "AB"}</span><span>Y</span>
      </span>
      <button className="btn" style={{ marginLeft: "auto" }} onClick={() => setApplied(!applied)}>
        {applied ? "Kembalikan" : "Terapkan aturan"}
      </button>
    </div>
  );
}

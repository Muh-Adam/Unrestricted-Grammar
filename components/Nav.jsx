"use client";
import { useEffect, useState } from "react";

const LINKS = [["video", "Video"], ["apa", "Pengertian"], ["beda", "Perbedaan"], ["kerja", "Cara kerja"], ["contoh", "Contoh"], ["mesin", "Mesin Turing"], ["ringkas", "Ringkasan"]];

export default function Nav() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    document.querySelectorAll("main section").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);
  return (
    <nav aria-label="Navigasi utama">
      <div className="wrap">
        <b>Tipe 0</b>
        <ul>
          {LINKS.map(([id, label]) => (
            <li key={id}><a href={`#${id}`} className={active === id ? "on" : ""}>{label}</a></li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

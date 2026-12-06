"use client";

export default function WatchButton() {
  const watch = () => {
    const v = document.getElementById("tata-video");
    if (!v) return;
    v.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => v.play().catch(() => {}), 600);
  };
  return <button className="btn" onClick={watch}>▶ Tonton video</button>;
}

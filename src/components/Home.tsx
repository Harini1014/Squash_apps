"use client";

import { CSSProperties, MouseEvent, useState } from "react";
import Brands from "./Brands";
import Hero from "./Hero";
import Navbar from "./Navbar";

export default function Home() {
  const [cursor, setCursor] = useState({ x: 50, y: 30 });

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setCursor({ x, y });
  };

  const spotlightStyle = {
    "--cursor-x": `${cursor.x}%`,
    "--cursor-y": `${cursor.y}%`,
  } as CSSProperties;

  return (
    <main
      className="home-page interactive-surface"
      onMouseMove={handleMouseMove}
      style={spotlightStyle}
    >
      <div className="home-container">
        <Navbar />
        <Hero />
      </div>
      <Brands />
    </main>
  );
}

"use client";

import { useEffect, useState } from "react";

export default function FallingStickers() {
  const [stickers, setStickers] = useState<Array<{ id: number; x: number; delay: number; duration: number }>>([]);

  useEffect(() => {
    // Generate 6 stickers with random positions and timings
    const newStickers = Array.from({ length: 6 }, (_, i) => ({
      id: i,
      x: Math.random() * 90 + 5, // 5% to 95% horizontal position
      delay: Math.random() * 5, // 0 to 5 seconds delay
      duration: Math.random() * 3 + 4, // 4 to 7 seconds fall duration
    }));
    setStickers(newStickers);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {stickers.map((sticker) => (
        <div
          key={sticker.id}
          className="absolute"
          style={{
            left: `${sticker.x}%`,
            top: '-100px',
            animation: `fall ${sticker.duration}s linear ${sticker.delay}s infinite`,
          }}
        >
          <img
            src="/devin-sticker.png"
            alt="Devin"
            className="w-12 h-12 opacity-80"
          />
        </div>
      ))}
      <style jsx>{`
        @keyframes fall {
          0% {
            top: -100px;
            transform: rotate(0deg);
          }
          100% {
            top: 100vh;
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}

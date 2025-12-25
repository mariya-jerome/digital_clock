"use client";

import { useEffect, useState } from "react";

export default function DigitalClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const hours = time.getHours().toString().padStart(2, "0");
  const minutes = time.getMinutes().toString().padStart(2, "0");
  const seconds = time.getSeconds().toString().padStart(2, "0");

  return (
  <div className="bg-black p-6 rounded-lg text-center">
    <h1 className="text-2xl font-bold mb-4 text-white">
      Digital Clock
    </h1>

    <div className="text-5xl font-mono tracking-widest text-white">
      {hours}:{minutes}:{seconds}
    </div>
  </div>
);
}

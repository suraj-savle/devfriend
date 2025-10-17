"use client";

import React, { useEffect, useRef, useState } from "react";
import { Play, Pause, RefreshCw } from "lucide-react";

export default function Stopwatch() {
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [display, setDisplay] = useState(0);
  const rafRef = useRef(null);
  const lastRef = useRef(0);

  // Start / Resume
  function handleStart() {
    if (running) return;
    lastRef.current = performance.now();
    setRunning(true);
    rafRef.current = requestAnimationFrame(tick);
  }

  // RAF tick
  function tick(now) {
    const current = elapsed + (now - lastRef.current);
    setDisplay(current);
    rafRef.current = requestAnimationFrame(tick);
  }

  // Pause (Break)
  function handlePause() {
    if (!running) return;
    cancelAnimationFrame(rafRef.current);
    const now = performance.now();
    const newElapsed = elapsed + (now - lastRef.current);
    setElapsed(newElapsed);
    setDisplay(newElapsed);
    setRunning(false);
  }

  // Restart
  function handleReset() {
    cancelAnimationFrame(rafRef.current);
    setRunning(false);
    setElapsed(0);
    setDisplay(0);
  }

  // Cleanup on unmount
  useEffect(() => {
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  // Format milliseconds into mm:ss:cs
  function formatTime(ms) {
    const total = Math.max(0, Math.floor(ms));
    const minutes = Math.floor(total / 60000);
    const seconds = Math.floor((total % 60000) / 1000);
    const centis = Math.floor((total % 1000) / 10);
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(
      2,
      "0"
    )}.${String(centis).padStart(2, "0")}`;
  }

  return (
    <div className="w-full max-w-60 my-2 p-4 border rounded-lg bg-muted/50 overflow-hidden">
      <div className="text-xs font-medium text-muted-foreground">
        STOPWATCH
      </div>
      <div className="flex flex-col items-center gap-4 mt-4 pt-1 border-t border-muted">
        <div className="text-5xl font-mono tracking-tight text-white">
          {formatTime(display)}
        </div>

        <div className="flex gap-3">
          <button
            onClick={running ? handlePause : handleStart}
            aria-label={running ? "Pause" : "Start"}
            className="flex items-center gap-2 px-4 py-1 rounded-lg text-primary bg-white/6 hover:bg-white/12 transition"
          >
            {running ? (
              <Pause className="w-5 h-3" />
            ) : (
              <Play className="w-5 h-3" />
            )}
            <span className="text-sm">
              {running ? "Break" : "Start"}
            </span>
          </button>

          <button
            onClick={handleReset}
            aria-label="Reset"
            className="flex items-center gap-2 px-4 py-1.5 rounded-lg border transition"
          >
            <RefreshCw className="w-5 h-3" />
            <span className="text-sm text-primary">Restart</span>
          </button>
        </div>
      </div>
    </div>
  );
}

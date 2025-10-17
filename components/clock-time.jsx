import React, { useEffect, useState } from "react";

function ClockTime() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (time) => {
    return time
      .toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      })
      .toLowerCase();
  };
  return (
    <div>
      <span className="text-white font-mono text-xl font-medium tracking-wider">
        {formatTime(currentTime)}
      </span>
    </div>
  );
}

export default ClockTime;

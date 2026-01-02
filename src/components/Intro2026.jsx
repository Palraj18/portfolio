import { useEffect } from "react";
import "../styles/Intro2026.css";

export default function Intro2026({ onFinish }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      sessionStorage.setItem("intro2026", "true");
      onFinish();
    }, 4200); // total intro duration

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="intro-2026">
      {/* Fireworks */}
      <div className="fireworks">
        {[...Array(8)].map((_, i) => (
          <span key={i} />
        ))}
      </div>

      {/* Year Text */}
      <div className="year">
        <span>2</span>
        <span>0</span>
        <span>2</span>
        <span>6</span>
      </div>
    </div>
  );
}

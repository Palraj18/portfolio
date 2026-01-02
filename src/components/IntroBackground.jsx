import { useEffect } from "react";
import "../styles/IntroBackground.css";

export default function IntroBackground({ onFinish }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      sessionStorage.setItem("introPlayed", "true");
      onFinish();
    }, 2800); // animation duration

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="intro-bg">
      <div className="intro-lines">
        {[...Array(14)].map((_, i) => (
          <span key={i} />
        ))}
      </div>
    </div>
  );
}

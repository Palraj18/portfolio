import { useEffect, useRef } from "react";
import "../styles/BackgroundLines.css";

export default function BackgroundLines() {
  const ref = useRef(null);
  const paused = useRef(false);
  const offset = useRef(0);

  useEffect(() => {
    let raf;

    const animate = () => {
      if (!paused.current && ref.current) {
        offset.current += 0.15;
        ref.current.style.setProperty(
          "--line-offset",
          `${offset.current}px`
        );
      }
      raf = requestAnimationFrame(animate);
    };

    animate();

    const onScroll = () => {
      if (!ref.current) return;
      const scrollY = window.scrollY;
      ref.current.style.setProperty(
        "--scroll-shift",
        `${scrollY * 0.12}px`
      );
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="bg-lines"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
    >
      <div className="lines-layer layer-1">
        {Array.from({ length: 14 }).map((_, i) => (
          <span key={i} />
        ))}
      </div>

      <div className="lines-layer layer-2">
        {Array.from({ length: 10 }).map((_, i) => (
          <span key={i} />
        ))}
      </div>
    </div>
  );
}

import { useEffect, useState } from "react";

export default function ScrollProgress() {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const totalScroll = doc.scrollTop;
      const scrollHeight = doc.scrollHeight - doc.clientHeight;
      setWidth((totalScroll / scrollHeight) * 100);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        height: "4px",
        width: `${width}%`,
        background: "linear-gradient(90deg, #00f7ff, #00c4cc)",
        zIndex: 2000,
      }}
    />
  );
}

import { useState, useEffect } from "react";
import ThemeToggle from "./ThemeToggle";
import "../styles/Navbar.css";

const navItems =  ["home", "services", "about", "skills", "projects", "connect"];

function Navbar({ theme, setTheme }) {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  const scrollTo = (id) => {
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  useEffect(() => {
    const onScroll = () => {
      navItems.forEach((sec) => {
        const el = document.getElementById(sec);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top < 100 && top > -el.clientHeight / 2) {
            setActive(sec);
          }
        }
      });
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className="navbar">
      <div className="logo" onClick={() => scrollTo("home")}>
        Zetsu<span>.</span>
      </div>

      <ul className={open ? "nav-links mobile" : "nav-links"}>
        {navItems.map((item) => (
          <li key={item}>
            <button
              className={active === item ? "active" : ""}
              onClick={() => scrollTo(item)}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </button>
          </li>
        ))}
      </ul>

      <div className="nav-right">
        <ThemeToggle
          toggleTheme={() => setTheme(theme === "dark" ? "light" : "dark")}
          theme={theme}
        />
        <button className="hamburger" onClick={() => setOpen(!open)}>
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
}

export default Navbar;

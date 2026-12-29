
"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./BackToTop.module.css";

export default function BackToTop() {
  const buttonRef = useRef(null);

  const [isVisible, setIsVisible] = useState(false);
  const [isOverFooter, setIsOverFooter] = useState(false);

  useEffect(() => {
    let frameId = null;

    const update = () => {
      frameId = null;

      setIsVisible(window.scrollY > 10);

      const footer = document.querySelector("footer");
      const button = buttonRef.current;

      if (!footer || !button) {
        setIsOverFooter(false);
        return;
      }

      const footerTop = footer.getBoundingClientRect().top;
      const buttonRect = button.getBoundingClientRect();
      const buttonCenter = buttonRect.top + buttonRect.height / 2;

      setIsOverFooter(footerTop <= buttonCenter);
    };

    const requestUpdate = () => {
      if (frameId !== null) return;

      frameId = window.requestAnimationFrame(update);
    };

    update();

    window.addEventListener("scroll", requestUpdate, {
      passive: true,
    });

    window.addEventListener("resize", requestUpdate);

    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);

      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  const handleClick = (event) => {
    event.preventDefault();

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const className = [
    styles.button,
    isVisible ? styles.visible : styles.hidden,
    isOverFooter ? styles.onFooter : "",
  ].join(" ");

  return (
    <a
      ref={buttonRef}
      href="#top"
      onClick={handleClick}
      className={className}
      aria-label="Back to top"
      title="Back to top"
      aria-hidden={!isVisible}
      tabIndex={isVisible ? undefined : -1}
    >
      <svg
        className={styles.ring}
        viewBox="0 0 42 42"
        aria-hidden="true"
      >
        <circle
          className={styles.ringCircle}
          cx="21"
          cy="21"
          r="20"
          pathLength="100"
        />
      </svg>

      <span className={styles.arrow} aria-hidden="true">
        ↑
      </span>
    </a>
  );
}

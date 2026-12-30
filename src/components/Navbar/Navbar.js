
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Navbar.module.css";

const basePath = "/studio-rasa";

export default function Navbar() {
  const pathname = usePathname();

  const [isVisible, setIsVisible] = useState(false);
  const [isOverContent, setIsOverContent] = useState(false);
const [showCreamShape, setShowCreamShape] = useState(false);

  const isHome = pathname === "/";

  const isFilms =
    pathname.startsWith("/films") ||
    pathname.startsWith("/projects");

  const isAbout = pathname.startsWith("/about");

  useEffect(() => {
    let frameId = null;

    const updateNavbar = () => {
      frameId = null;

      const hero = document.querySelector(
        "main > section:first-child"
      );

      const header = document.querySelector(
        `.${styles.header}`
      );

      const footer = document.querySelector("footer");

      const headerRect = header
        ? header.getBoundingClientRect()
        : null;

      const touchingFooter =
        footer && headerRect
          ? footer.getBoundingClientRect().top <= headerRect.bottom
          : false;

      if (!hero || !header) {
        setIsVisible(true);
        setIsOverContent(true);
        setShowCreamShape(!touchingFooter);
        return;
      }

      const heroRect = hero.getBoundingClientRect();

      const isVideoPage =
        pathname === "/" ||
        pathname.startsWith("/films/") ||
        pathname.startsWith("/about");

      if (!isVideoPage) {
        setIsVisible(true);
        setIsOverContent(true);
        setShowCreamShape(!touchingFooter);
        return;
      }

      const heroTop = heroRect.top + window.scrollY;
      const heroHeight = heroRect.height;
      const revealPoint = heroTop + heroHeight * 0.15;
      const currentScroll = window.scrollY;

      const headerCenter =
        headerRect.top + headerRect.height / 2;

      const crossedVideoBoundary =
        heroRect.bottom <= headerCenter;

      const videoPassedViewport =
        heroRect.bottom <= 0;

      setIsVisible(currentScroll >= revealPoint);
      setIsOverContent(crossedVideoBoundary);
      setShowCreamShape(videoPassedViewport && !touchingFooter );
    };

    const requestUpdate = () => {
      if (frameId !== null) return;

      frameId = window.requestAnimationFrame(updateNavbar);
    };

    updateNavbar();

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
  }, [pathname]);

  const headerClassName = [
    styles.header,
    isVisible ? styles.visible : styles.hidden,
    isOverContent ? styles.contentTheme : styles.videoTheme,
    showCreamShape ? styles.withCreamShape : "",
  ].join(" ");

  return (
    <header className={headerClassName}>
      <nav
        className={styles.nav}
        aria-label="Main navigation"
      >
        <Link
          href="/"
          className={styles.logoLink}
          aria-label="Studio Rasa Home"
          tabIndex={isVisible ? undefined : -1}
        >
          <img
            src={
              isOverContent
                ? `${basePath}/logo/logo-red.svg`
                : `${basePath}/logo/logo-cream.svg`
            }
            alt="Studio Rasa"
            className={styles.logo}
          />
        </Link>

        <div className={styles.navLinks}>
          <Link
            href="/"
            className={
              isHome ? styles.active : styles.navLink
            }
            aria-current={isHome ? "page" : undefined}
            tabIndex={isVisible ? undefined : -1}
          >
            HOME
          </Link>

          <Link
            href="/#films"
            className={
              isFilms ? styles.active : styles.navLink
            }
            aria-current={isFilms ? "page" : undefined}
            tabIndex={isVisible ? undefined : -1}
          >
            FILMS
          </Link>

          <Link
            href="/about"
            className={
              isAbout ? styles.active : styles.navLink
            }
            aria-current={isAbout ? "page" : undefined}
            tabIndex={isVisible ? undefined : -1}
          >
            ABOUT
          </Link>
        </div>

        <Link
          href="#contact"
          className={styles.contactButton}
          tabIndex={isVisible ? undefined : -1}
        >
          <span>Let&apos;s Frame Something</span>

          <span
            className={styles.arrow}
            aria-hidden="true"
          />
        </Link>
      </nav>
    </header>
  );
}

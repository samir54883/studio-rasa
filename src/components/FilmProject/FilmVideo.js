"use client";

import MuxPlayer from "@mux/mux-player-react";

const ACCENT = "#8D191C";

const MENU_CSS = `
  media-chrome-menu-item[aria-checked="true"] {
    color: ${ACCENT};
  }
`;

function getPlaybackId(url) {
  if (!url) return null;
  try {
    const { hostname, pathname } = new URL(url);
    if (!hostname.endsWith("mux.com")) return null;
    return pathname.replace(/^\/+/, "").split(/[/.]/)[0] || null;
  } catch {
    return /^[A-Za-z0-9]+$/.test(url) ? url : null;
  }
}

function styleMenus(root) {
  if (!root) return;

  root.querySelectorAll("*").forEach((el) => {
    if (!el.shadowRoot) return;

    if (
      el.tagName.includes("MENU") &&
      !el.shadowRoot.querySelector("style[data-rasa]")
    ) {
      const style = document.createElement("style");
      style.dataset.rasa = "";
      style.textContent = MENU_CSS;
      el.shadowRoot.appendChild(style);
    }

    styleMenus(el.shadowRoot);
  });
}

const wrapperStyle = {
  position: "absolute",
  inset: 0,
  overflow: "hidden",
};

const playerStyle = {
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%",
  aspectRatio: "auto",
  "--media-object-fit": "cover",
  "--media-object-position": "center",
  "--center-controls": "none",
  "--loading-indicator": "none",
  "--media-time-range-buffered-color": "transparent",
};

export default function FilmVideo({ url, title }) {
  const playbackId = getPlaybackId(url);

  if (!playbackId) return null;

  const handleLoaded = (event) => {
    styleMenus(event.target.shadowRoot);
  };

  const handleFirstPlay = (event) => {
    const player = event.target;
    styleMenus(player.shadowRoot);

    if (player.dataset.soundChecked) return;
    player.dataset.soundChecked = "true";

    if (navigator.userActivation?.hasBeenActive) {
      player.muted = false;
    }
  };

  return (
    <div style={wrapperStyle}>
      <MuxPlayer
        style={playerStyle}
        playbackId={playbackId}
        metadata={{ video_title: title }}
        streamType="on-demand"
        thumbnailTime={0}
        primaryColor="#FFF3E0"
        accentColor={ACCENT}
        autoPlay="muted"
        muted
        loop
        playsInline
        onLoadedMetadata={handleLoaded}
        onPlaying={handleFirstPlay}
      />
    </div>
  );
}
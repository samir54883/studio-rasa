"use client";

import MuxPlayer from "@mux/mux-player-react";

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

  const handleFirstPlay = (event) => {
    const player = event.target;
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
        accentColor="#6E1316"
        autoPlay="muted"
        muted
        loop
        playsInline
        onPlaying={handleFirstPlay}
      />
    </div>
  );
}
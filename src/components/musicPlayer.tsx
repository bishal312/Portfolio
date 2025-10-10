// src/components/MusicPlayer.tsx
import { div } from "motion/react-client";
import { createSignal, onCleanup, onMount } from "solid-js";

const STORAGE_KEY = "site-music-playing";

export default function MusicPlayer(props: {
  src?: string; // e.g. "/audio/hero-music.mp3"
  loop?: boolean;
  initialVolume?: number; // 0.0 - 1.0
}) {
  const src = props.src ?? "/audio/hero-music.mp3";
  const loop = props.loop ?? true;
  const initialVolume = props.initialVolume ?? 0.5;

  const [isPlaying, setIsPlaying] = createSignal<boolean>(false);
  const [needsGesture, setNeedsGesture] = createSignal<boolean>(false);
  const [isMuted, setIsMuted] = createSignal<boolean>(false);

  let audio: HTMLAudioElement | null = null;

  const startAudio = async (fromUserGesture = false) => {
    if (!audio) return;
    audio.loop = loop;
    audio.volume = initialVolume;
    audio.muted = isMuted();
    audio.preload = "auto";
    // audio.playsInline = true;

    try {
      // attempt to play
      await audio.play();
      setIsPlaying(true);
      setNeedsGesture(false);
      // persist user intent
      try {
        localStorage.setItem(STORAGE_KEY, "1");
      } catch { }
    } catch (err) {
      // Browser blocked autoplay with sound
      // If it was from a user gesture, try again (some browsers require direct gesture)
      if (fromUserGesture) {
        // try again once
        try {
          await audio.play();
          setIsPlaying(true);
          setNeedsGesture(false);
          try {
            localStorage.setItem(STORAGE_KEY, "1");
          } catch { }
          return;
        } catch { }
      }
      setNeedsGesture(true);
      setIsPlaying(false);
    }
  };

  const stopAudio = () => {
    if (!audio) return;
    audio.pause();
    try {
      localStorage.setItem(STORAGE_KEY, "0");
    } catch { }
    setIsPlaying(false);
  };

  const togglePlay = async (userGesture = true) => {
    if (!audio) return;
    if (isPlaying()) {
      stopAudio();
    } else {
      await startAudio(userGesture);
    }
  };

  const toggleMute = () => {
    if (!audio) return;
    const newMuted = !isMuted();
    setIsMuted(newMuted);
    audio.muted = newMuted;
    // keep playing state as-is
  };

  onMount(() => {
    // create audio element
    audio = new Audio(src);
    audio.loop = loop;
    audio.volume = initialVolume;
    audio.preload = "auto";
    // audio.playsInline = true;

    // If user previously allowed autoplay, try to play
    const previouslyAllowed = (() => {
      try {
        return localStorage.getItem(STORAGE_KEY) === "1";
      } catch {
        return false;
      }
    })();

    // try autoplay (may be blocked)
    startAudio(false).then(() => {
      // If autoplay failed but user previously allowed, we can still mark needsGesture true
      if (!isPlaying() && previouslyAllowed) {
        setNeedsGesture(true);
      }
    });

    // If the user interacts anywhere, try to start (handles some browsers requiring direct gesture).
    const onFirstUserGesture = async () => {
      if (!audio) return;
      if (!isPlaying()) {
        await startAudio(true);
      }
      // remove listener after first gesture
      document.removeEventListener("pointerdown", onFirstUserGesture);
      document.removeEventListener("keydown", onFirstUserGesture);
    };
    document.addEventListener("pointerdown", onFirstUserGesture);
    document.addEventListener("keydown", onFirstUserGesture);

    // Pause/resume on visibility change (optional behaviour)
    const onVisibility = () => {
      if (!audio) return;
      if (document.hidden) {
        // pause but remember state
        if (isPlaying()) {
          audio.pause();
        }
      } else {
        // only resume if we thought it was playing before (we store that in isPlaying)
        if (isPlaying()) {
          // some browsers require a user gesture to resume playback of audio with sound.
          // We'll attempt to play; if it fails, show the play button.
          audio.play().catch(() => setNeedsGesture(true));
        }
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    onCleanup(() => {
      document.removeEventListener("pointerdown", onFirstUserGesture);
      document.removeEventListener("keydown", onFirstUserGesture);
      document.removeEventListener("visibilitychange", onVisibility);
      if (audio) {
        try {
          audio.pause();
          audio.src = "";
        } catch { }
        audio = null;
      }
    });
  });

  // UI: small unobtrusive controls + overlay gesture button when needed
  return (
    <>
      {/* Overlay prompt shown only when browser blocked autoplay and user hasn't triggered gesture */}
      {needsGesture() && (
        <div
          // full-screen translucent overlay — style as you like
          style={{
            position: "fixed",
            inset: "0",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            display: "flex",
            "align-items": "center",
            "justify-content": "center",
            "background-color": "rgba(0,0,0,0.5)",
            "backdrop-filter": "blur(4px)",
            "z-index": 9999,
            "pointer-events": "all",
          }}
          aria-hidden={!needsGesture()}
        >
          <button
            aria-label="Play site music"
            onClick={() => togglePlay(true)}
            style={{
              padding: "1rem 1.5rem",
              "font-size": "1.125rem",
              "border-radius": "0.5rem",
              border: "none",
              cursor: "pointer",
            }}
          >
            ▶ Play music
          </button>
        </div>
      )}

      {/* Small fixed control (bottom-left) - always visible */}
      <div
        style={{
          position: "fixed",
          left: "1rem",
          bottom: "1rem",
          display: "flex",
          gap: "0.5rem",
          "align-items": "center",
          "z-index": 9999,
        }}
      >
        <button
          aria-pressed={isPlaying()}
          aria-label={isPlaying() ? "Pause music" : "Play music"}
          onClick={() => togglePlay(true)}
          style={{
            padding: "0.5rem",
            "border-radius": "0.375rem",
            border: "none",
            cursor: "pointer",
          }}
        >
          {isPlaying() ? (<div class="bg-gray-600 rounded-2xl w-10">⏸</div>) : (<div class="bg-gray-600 rounded-2xl w-10">▶</div>)}
        </button>

        <button
          aria-pressed={isMuted()}
          aria-label={isMuted() ? "Unmute music" : "Mute music"}
          onClick={toggleMute}
          style={{
            padding: "0.5rem",
            "border-radius": "0.375rem",
            border: "none",
            cursor: "pointer",
          }}
        >
          {isMuted() ? (<div class="bg-gray-600 rounded-2xl w-10">🔇</div>) : <div class="bg-gray-600 rounded-2xl w-10">🔊</div>}
        </button>
      </div>
    </>
  );
}

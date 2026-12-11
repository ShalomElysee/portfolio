import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Diaporama consultable sur place : on fait défiler les diapositives
// (boutons, flèches du clavier ou glissement au doigt), sans téléchargement.
export default function SlideViewer({ title, slides }) {
  const trackRef = useRef(null);
  const [index, setIndex] = useState(0);

  const goTo = (i) => {
    const track = trackRef.current;
    if (!track) return;
    const next = Math.max(0, Math.min(slides.length - 1, i));
    track.scrollTo({ left: next * track.clientWidth, behavior: "smooth" });
  };

  const onScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    setIndex(Math.round(track.scrollLeft / track.clientWidth));
  };

  const onKeyDown = (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(index + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(index - 1);
    }
  };

  const buttonClass =
    "flex h-9 w-9 items-center justify-center rounded-full border border-line text-blue transition-colors hover:border-blue hover:bg-blue hover:text-paper disabled:pointer-events-none disabled:opacity-30";

  return (
    <figure className="mt-6 overflow-hidden border border-line">
      <div
        ref={trackRef}
        onScroll={onScroll}
        onKeyDown={onKeyDown}
        tabIndex={0}
        role="region"
        aria-roledescription="diaporama"
        aria-label={title}
        className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-blue [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((src, i) => (
          <img
            key={src}
            src={src}
            alt={`${title}, diapositive ${i + 1} sur ${slides.length}`}
            loading={i < 2 ? "eager" : "lazy"}
            draggable={false}
            onContextMenu={(event) => event.preventDefault()}
            className="aspect-video w-full shrink-0 snap-center object-contain"
          />
        ))}
      </div>

      <figcaption className="flex items-center justify-between gap-4 border-t border-line px-4 py-2.5">
        <span className="truncate font-mono text-xs text-ink-faint">
          {title}
        </span>
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            disabled={index === 0}
            aria-label="Diapositive précédente"
            className={buttonClass}
          >
            <ChevronLeft size={16} />
          </button>
          <span
            className="w-14 text-center font-mono text-xs text-ink-soft"
            aria-live="polite"
          >
            {index + 1} / {slides.length}
          </span>
          <button
            type="button"
            onClick={() => goTo(index + 1)}
            disabled={index === slides.length - 1}
            aria-label="Diapositive suivante"
            className={buttonClass}
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </figcaption>
    </figure>
  );
}

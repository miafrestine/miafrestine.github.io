import { useCallback, useEffect, useRef, useState } from "react";

/*
  Tiny scroll-snap carousel helper.
  Attach `trackRef` and `onScroll` to a horizontally scrolling flex container whose
  children match `cardSelector`. It reports which "page" you are on, how many pages
  there are for the current screen width, and whether you are at either end.
*/
export default function useCarousel(cardSelector) {
  const trackRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [pages, setPages] = useState(1);
  const [edges, setEdges] = useState({ start: true, end: false });

  const metrics = useCallback(() => {
    const track = trackRef.current;
    const cards = track ? track.querySelectorAll(cardSelector) : [];
    if (!track || cards.length === 0) return null;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return { track, gap, total: cards.length, step: cards[0].getBoundingClientRect().width + gap };
  }, [cardSelector]);

  const update = useCallback(() => {
    const m = metrics();
    if (!m) return;
    const { track, gap, total, step } = m;
    const visible = Math.max(1, Math.round((track.clientWidth + gap) / step));
    const count = Math.max(1, total - visible + 1);
    const atEnd = track.scrollLeft >= track.scrollWidth - track.clientWidth - 2;
    setPages(count);
    setIndex(atEnd ? count - 1 : Math.min(count - 1, Math.round(track.scrollLeft / step)));
    setEdges({ start: track.scrollLeft <= 2, end: atEnd });
  }, [metrics]);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const behavior = () => (window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth");

  const scrollByCard = useCallback((direction) => {
    const m = metrics();
    if (m) m.track.scrollBy({ left: direction * m.step, behavior: behavior() });
  }, [metrics]);

  const goTo = useCallback((page) => {
    const m = metrics();
    if (m) m.track.scrollTo({ left: page * m.step, behavior: behavior() });
  }, [metrics]);

  return { trackRef, index, pages, edges, onScroll: update, scrollByCard, goTo };
}

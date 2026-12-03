import { useCallback, useEffect, useRef } from "react";
import useMotionPrefs from "@/hooks/useMotionPrefs";

const FRICTION = 0.95;
const MIN_VELOCITY = 0.08;

function isActionTarget(target) {
  if (!(target instanceof Element)) return false;
  return Boolean(
    target.closest(
      ".split-btn, .ix-icon-btn, button, input, textarea, select, [role='button'], a[href], a[to]",
    ),
  );
}

export default function useDragRail() {
  const { reducedMotion } = useMotionPrefs();
  const railRef = useRef(null);
  const drag = useRef({
    active: false,
    startX: 0,
    startScroll: 0,
    lastX: 0,
    lastT: 0,
    velocity: 0,
    moved: false,
  });
  const rafRef = useRef(0);
  const enabled = !reducedMotion;

  const tick = useCallback(() => {
    const node = railRef.current;
    const state = drag.current;

    if (node && !state.active && Math.abs(state.velocity) > MIN_VELOCITY) {
      node.scrollLeft -= state.velocity;
      state.velocity *= FRICTION;
      if (Math.abs(state.velocity) <= MIN_VELOCITY) state.velocity = 0;
    }

    rafRef.current = window.requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;
    rafRef.current = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafRef.current);
  }, [enabled, tick]);

  useEffect(() => {
    const node = railRef.current;
    if (!node || !enabled) return undefined;

    const onPointerDown = (event) => {
      if (event.button !== 0) return;
      if (isActionTarget(event.target)) {
        drag.current.active = false;
        drag.current.moved = false;
        return;
      }
      drag.current.active = true;
      drag.current.moved = false;
      drag.current.startX = event.clientX;
      drag.current.startScroll = node.scrollLeft;
      drag.current.lastX = event.clientX;
      drag.current.lastT = performance.now();
      drag.current.velocity = 0;
      node.setPointerCapture?.(event.pointerId);
    };

    const onPointerMove = (event) => {
      if (!drag.current.active) return;
      const dx = event.clientX - drag.current.startX;
      if (Math.abs(dx) > 6) drag.current.moved = true;
      if (!drag.current.moved) return;
      node.scrollLeft = drag.current.startScroll - dx;

      const now = performance.now();
      const dt = Math.max(1, now - drag.current.lastT);
      drag.current.velocity = ((event.clientX - drag.current.lastX) / dt) * 16;
      drag.current.lastX = event.clientX;
      drag.current.lastT = now;
    };

    const onPointerUp = (event) => {
      if (!drag.current.active) return;
      drag.current.active = false;
      try {
        node.releasePointerCapture?.(event.pointerId);
      } catch {}
      window.setTimeout(() => {
        drag.current.moved = false;
      }, 0);
    };

    const onClickCapture = (event) => {
      if (!drag.current.moved) return;
      if (isActionTarget(event.target)) {
        drag.current.moved = false;
        return;
      }
      event.preventDefault();
      event.stopPropagation();
      drag.current.moved = false;
    };

    const onLeave = () => {
      drag.current.active = false;
    };

    node.addEventListener("pointerdown", onPointerDown);
    node.addEventListener("pointermove", onPointerMove);
    node.addEventListener("pointerup", onPointerUp);
    node.addEventListener("pointercancel", onPointerUp);
    node.addEventListener("click", onClickCapture, true);
    node.addEventListener("pointerleave", onLeave);

    return () => {
      node.removeEventListener("pointerdown", onPointerDown);
      node.removeEventListener("pointermove", onPointerMove);
      node.removeEventListener("pointerup", onPointerUp);
      node.removeEventListener("pointercancel", onPointerUp);
      node.removeEventListener("click", onClickCapture, true);
      node.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled]);

  return { railRef, enabled };
}

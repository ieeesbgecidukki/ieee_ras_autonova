"use client";

import { useEffect, useRef } from "react";

const interactiveSelector = 'a, button, [role="button"]';
const pointerQuery =
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

export default function SensorCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const pointerMedia = window.matchMedia(pointerQuery);

    if (!cursor || !pointerMedia.matches) return;

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;

      cursor.style.setProperty("--sensor-cursor-x", `${event.clientX}px`);
      cursor.style.setProperty("--sensor-cursor-y", `${event.clientY}px`);
      cursor.dataset.visible = "true";
      cursor.dataset.hover =
        event.target instanceof Element &&
        Boolean(event.target.closest(interactiveSelector))
          ? "true"
          : "false";
    };

    const handlePointerLeave = () => {
      cursor.dataset.visible = "false";
      cursor.dataset.hover = "false";
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    document.documentElement.addEventListener(
      "pointerleave",
      handlePointerLeave,
    );

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener(
        "pointerleave",
        handlePointerLeave,
      );
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="sensor-cursor"
      data-visible="false"
      data-hover="false"
      aria-hidden="true"
    >
      <span className="sensor-cursor__ring" />
      <span className="sensor-cursor__dot" />
    </div>
  );
}
